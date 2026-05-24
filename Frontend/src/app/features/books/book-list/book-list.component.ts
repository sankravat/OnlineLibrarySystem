import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';

import { BookModel } from '../../../core/models/book.model';
import { BookService } from '../../../core/services/book.service';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { BookDetailsComponent } from '../book-details/book-details.component';
import { AddBookComponent } from '../add-book/add-book.component';
import { EditBookComponent } from '../edit-book/edit-book.component';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatDialogModule,
    MatTableModule,
    MatButtonModule,
    MatInputModule,
    MatIconModule,
    MatTooltipModule,
    MatChipsModule,
    MatMenuModule,
    LoadingSpinnerComponent
  ],
  template: `
    <app-loading-spinner [isLoading]="isLoading" message="Fetching library catalog..."></app-loading-spinner>

    <div class="catalog-container">
      <!-- Welcome Header Banner -->
      <div class="welcome-banner">
        <div class="banner-text">
          <h1>Explore Our Library</h1>
          <p>Discover, search, and manage a curated selection of literature.</p>
        </div>
        
        <button mat-flat-button color="accent" class="add-book-btn" (click)="openAddBook()" *ngIf="isAdmin">
          <mat-icon>add</mat-icon>
          <span>Add New Book</span>
        </button>
      </div>

      <!-- Search & Filters Panel -->
      <div class="filters-panel glass-panel">
        <div class="search-bar-wrapper">
          <mat-icon class="search-icon">search</mat-icon>
          <input type="text" [(ngModel)]="searchQuery" (ngModelChange)="applySearchAndFilter()" placeholder="Search by title, author, or category..." class="search-input" />
          <button mat-icon-button *ngIf="searchQuery" (click)="clearSearch()" class="clear-search-btn">
            <mat-icon>close</mat-icon>
          </button>
        </div>

        <div class="display-toggles">
          <button mat-icon-button (click)="viewMode = 'grid'" [class.active-toggle]="viewMode === 'grid'" matTooltip="Grid View" class="toggle-btn">
            <mat-icon>grid_view</mat-icon>
          </button>
          <button mat-icon-button (click)="viewMode = 'table'" [class.active-toggle]="viewMode === 'table'" matTooltip="Table View" class="toggle-btn">
            <mat-icon>format_list_bulleted</mat-icon>
          </button>
        </div>
      </div>

      <!-- Quick Category Pills -->
      <div class="category-scroll-container">
        <div class="category-pills">
          <button *ngFor="let cat of categories" class="category-pill" [class.active-pill]="selectedCategory === cat" (click)="selectCategory(cat)">
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- CATALOG BODY -->
      <ng-container *ngIf="filteredBooks.length > 0; else emptyState">
        
        <!-- Grid View Mode -->
        <div class="books-grid" *ngIf="viewMode === 'grid'">
          <div class="book-card-item glass-panel" *ngFor="let book of filteredBooks; trackBy: trackByBookId" (click)="openDetails(book)">
            
            <div class="card-glow"></div>
            
            <div class="card-header">
              <span class="card-category">{{ book.category }}</span>
              <span class="card-status-badge" [ngClass]="book.isAvailable ? 'available' : 'borrowed'">
                {{ book.isAvailable ? 'Available' : 'Unavailable' }}
              </span>
            </div>

            <div class="card-horizontal-content">
              <div class="book-cover-container">
                <img *ngIf="book.imageUrl; else noImage" [src]="book.imageUrl" alt="Book cover" class="book-cover-img" />
                <ng-template #noImage>
                  <div class="book-cover-placeholder">
                    <mat-icon>menu_book</mat-icon>
                  </div>
                </ng-template>
              </div>

              <div class="card-body">
                <h2 class="card-title" [matTooltip]="book.title">{{ book.title }}</h2>
                <p class="card-author">by {{ book.author }}</p>
                
                <div class="card-footer">
                  <span class="card-price">{{ book.price | currency:'INR':'symbol':'1.2-2' }}</span>
                  <span class="card-date">{{ book.publishedDate | date:'yyyy' }}</span>
                </div>
              </div>
            </div>

            <!-- Admin specific card controls -->
            <div class="card-actions" *ngIf="isAdmin">
              <button mat-icon-button color="accent" (click)="openEditBook(book, $event)" matTooltip="Edit Book" class="action-btn">
                <mat-icon>edit</mat-icon>
              </button>
              <button mat-icon-button color="warn" (click)="deleteBook(book, $event)" matTooltip="Delete Book" class="action-btn">
                <mat-icon>delete</mat-icon>
              </button>
            </div>
          </div>
        </div>

        <!-- Table View Mode -->
        <div class="table-wrapper glass-panel" *ngIf="viewMode === 'table'">
          <table mat-table [dataSource]="filteredBooks" class="responsive-table">
            <!-- Title Column -->
            <ng-container matColumnDef="title">
              <th mat-header-cell *matHeaderCellDef>Title</th>
              <td mat-cell *matCellDef="let book" class="bold-text">{{ book.title }}</td>
            </ng-container>

            <!-- Author Column -->
            <ng-container matColumnDef="author">
              <th mat-header-cell *matHeaderCellDef>Author</th>
              <td mat-cell *matCellDef="let book">{{ book.author }}</td>
            </ng-container>

            <!-- Category Column -->
            <ng-container matColumnDef="category">
              <th mat-header-cell *matHeaderCellDef>Category</th>
              <td mat-cell *matCellDef="let book">
                <span class="table-cat-badge">{{ book.category }}</span>
              </td>
            </ng-container>

            <!-- Price Column -->
            <ng-container matColumnDef="price">
              <th mat-header-cell *matHeaderCellDef>Price</th>
              <td mat-cell *matCellDef="let book" class="price-cell">{{ book.price | currency:'INR':'symbol':'1.2-2' }}</td>
            </ng-container>

            <!-- Published Date Column -->
            <ng-container matColumnDef="publishedDate">
              <th mat-header-cell *matHeaderCellDef>Published</th>
              <td mat-cell *matCellDef="let book">{{ book.publishedDate | date:'longDate' }}</td>
            </ng-container>

            <!-- Status Column -->
            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef>Status</th>
              <td mat-cell *matCellDef="let book">
                <span class="table-status-chip" [ngClass]="book.isAvailable ? 'available' : 'borrowed'">
                  {{ book.isAvailable ? 'Available' : 'Unavailable' }}
                </span>
              </td>
            </ng-container>

            <!-- Actions Column -->
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef class="actions-header">Actions</th>
              <td mat-cell *matCellDef="let book" class="actions-cell">
                <button mat-icon-button (click)="openDetails(book)" matTooltip="View Details" class="action-btn-normal">
                  <mat-icon>visibility</mat-icon>
                </button>
                <ng-container *ngIf="isAdmin">
                  <button mat-icon-button color="accent" (click)="openEditBook(book, $event)" matTooltip="Edit Book" class="action-btn-accent">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <button mat-icon-button color="warn" (click)="deleteBook(book, $event)" matTooltip="Delete Book" class="action-btn-warn">
                    <mat-icon>delete</mat-icon>
                  </button>
                </ng-container>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;" class="table-row-hover"></tr>
          </table>
        </div>

      </ng-container>

      <!-- Empty State -->
      <ng-template #emptyState>
        <div class="empty-state-card glass-panel">
          <div class="empty-icon-circle">
            <mat-icon>menu_book</mat-icon>
          </div>
          <h2>No Books Found</h2>
          <p>We couldn't find any books matching your search query or selected category pill. Try clearing your filters or adding a new book!</p>
          <div class="empty-actions">
            <button mat-button class="clear-filters-btn" (click)="resetFilters()">Clear Filters</button>
            <button mat-flat-button color="accent" (click)="openAddBook()" *ngIf="isAdmin" class="empty-add-btn">Add Book</button>
          </div>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .catalog-container {
      padding: 1.5rem;
      max-width: 1200px;
      margin: 70px auto 0 auto; /* Clear fixed header */
      min-height: calc(100vh - 120px);
      box-sizing: border-box;
    }

    /* Welcome Header */
    .welcome-banner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      flex-wrap: wrap;
      gap: 1.5rem;
    }

    .banner-text h1 {
      font-size: 2.25rem;
      font-weight: 800;
      margin: 0;
      letter-spacing: -0.03em;
      background: linear-gradient(135deg, #ffffff 40%, #94a3b8 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    :host-context(body.light-theme) .banner-text h1 {
      background: linear-gradient(135deg, #0f172a 40%, #475569 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .banner-text p {
      color: #94a3b8;
      font-size: 1.05rem;
      margin: 0.35rem 0 0 0;
    }

    .add-book-btn {
      border-radius: 10px;
      font-weight: 600;
      height: 48px;
      padding: 0 1.5rem;
      background: linear-gradient(135deg, #a855f7 0%, #7c3aed 100%);
      color: #ffffff !important;
      box-shadow: 0 4px 14px rgba(124, 58, 237, 0.4);
      border: none;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .add-book-btn:hover {
      box-shadow: 0 6px 18px rgba(124, 58, 237, 0.6);
      transform: translateY(-1px);
    }

    /* Filters Panel */
    .filters-panel {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem 1.5rem;
      border-radius: 16px;
      gap: 1.5rem;
      margin-bottom: 1.25rem;
    }

    .glass-panel {
      background: rgba(15, 23, 42, 0.6) !important;
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.08);
      box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.2);
    }

    :host-context(body.light-theme) .glass-panel {
      background: rgba(255, 255, 255, 0.75) !important;
      border: 1px solid rgba(0, 0, 0, 0.06);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
    }

    .search-bar-wrapper {
      display: flex;
      align-items: center;
      flex: 1;
      position: relative;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.06);
      padding: 0.5rem 1rem;
      border-radius: 12px;
      transition: all 0.2s ease;
    }

    .search-bar-wrapper:focus-within {
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(6, 182, 212, 0.4);
      box-shadow: 0 0 10px rgba(6, 182, 212, 0.15);
    }

    :host-context(body.light-theme) .search-bar-wrapper {
      background: rgba(0, 0, 0, 0.02);
      border: 1px solid rgba(0, 0, 0, 0.06);
    }

    :host-context(body.light-theme) .search-bar-wrapper:focus-within {
      background: #ffffff;
      border-color: #06b6d4;
    }

    .search-icon {
      color: #64748b;
      margin-right: 0.5rem;
    }

    .search-input {
      border: none;
      background: transparent;
      outline: none;
      color: #f8fafc;
      width: 100%;
      font-size: 0.95rem;
    }

    :host-context(body.light-theme) .search-input {
      color: #0f172a;
    }

    .clear-search-btn {
      color: #64748b;
      width: 24px;
      height: 24px;
      line-height: 24px;
    }

    .display-toggles {
      display: flex;
      gap: 0.5rem;
    }

    .toggle-btn {
      color: #64748b;
    }

    .active-toggle {
      color: #06b6d4 !important;
      background: rgba(6, 182, 212, 0.1);
    }

    /* Category Pills Scroll Container */
    .category-scroll-container {
      overflow-x: auto;
      margin-bottom: 2rem;
      padding-bottom: 0.25rem;
      scrollbar-width: none; /* Hide standard Firefox scrollbar */
    }

    .category-scroll-container::-webkit-scrollbar {
      display: none; /* Hide Chrome scrollbars */
    }

    .category-pills {
      display: flex;
      gap: 0.65rem;
      width: max-content;
    }

    .category-pill {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.06);
      color: #94a3b8;
      padding: 0.45rem 1.15rem;
      border-radius: 9999px;
      font-size: 0.85rem;
      font-weight: 550;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .category-pill:hover {
      background: rgba(255, 255, 255, 0.06);
      color: #f8fafc;
    }

    .active-pill {
      background: #06b6d4 !important;
      color: #ffffff !important;
      border-color: #06b6d4 !important;
      box-shadow: 0 4px 12px rgba(6, 182, 212, 0.3);
    }

    :host-context(body.light-theme) .category-pill {
      background: rgba(0, 0, 0, 0.02);
      border: 1px solid rgba(0, 0, 0, 0.05);
      color: #475569;
    }

    :host-context(body.light-theme) .category-pill:hover {
      background: rgba(0, 0, 0, 0.04);
      color: #0f172a;
    }

    :host-context(body.light-theme) .active-pill {
      background: #06b6d4 !important;
      color: #ffffff !important;
      box-shadow: 0 3px 8px rgba(6, 182, 212, 0.2);
    }

    /* GRID CARDS STYLES */
    .books-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
      gap: 1.5rem;
      animation: fadeInUp 0.4s ease-out;
    }

    .book-card-item {
      padding: 1.25rem;
      border-radius: 20px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      height: 210px;
      transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease;
      box-sizing: border-box;
    }

    .card-horizontal-content {
      display: flex;
      gap: 1.25rem;
      flex: 1;
      min-height: 0;
      z-index: 2;
    }

    .book-cover-container {
      width: 90px;
      height: 125px;
      border-radius: 12px;
      overflow: hidden;
      flex-shrink: 0;
      border: 1px solid rgba(255, 255, 255, 0.08);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      background: rgba(255, 255, 255, 0.02);
      display: flex;
      justify-content: center;
      align-items: center;
    }

    :host-context(body.light-theme) .book-cover-container {
      border: 1px solid rgba(0, 0, 0, 0.06);
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.06);
      background: rgba(0, 0, 0, 0.01);
    }

    .book-cover-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .book-card-item:hover .book-cover-img {
      transform: scale(1.05);
    }

    .book-cover-placeholder {
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, rgba(168, 85, 247, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%);
      display: flex;
      justify-content: center;
      align-items: center;
      color: #06b6d4;
    }

    .book-cover-placeholder mat-icon {
      font-size: 2.25rem;
      width: 2.25rem;
      height: 2.25rem;
    }

    .book-card-item:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.3) !important;
      border-color: rgba(6, 182, 212, 0.2);
    }

    :host-context(body.light-theme) .book-card-item:hover {
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08) !important;
      border-color: rgba(6, 182, 212, 0.3);
    }

    .card-glow {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at 80% 20%, rgba(6, 182, 212, 0.08) 0%, rgba(0,0,0,0) 60%);
      pointer-events: none;
      z-index: 1;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      z-index: 2;
    }

    .card-category {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #06b6d4;
    }

    .card-status-badge {
      font-size: 0.72rem;
      font-weight: 600;
      padding: 0.2rem 0.55rem;
      border-radius: 6px;
    }

    .card-status-badge.available {
      background: rgba(74, 222, 128, 0.1);
      color: #4ade80;
    }

    .card-status-badge.borrowed {
      background: rgba(251, 113, 133, 0.1);
      color: #fb7185;
    }

    :host-context(body.light-theme) .card-status-badge.available {
      background: rgba(22, 163, 74, 0.08);
      color: #15803d;
    }

    :host-context(body.light-theme) .card-status-badge.borrowed {
      background: rgba(225, 29, 72, 0.08);
      color: #be123c;
    }

    .card-body {
      display: flex;
      flex-direction: column;
      flex: 1;
      z-index: 2;
    }

    .card-title {
      font-size: 1.25rem;
      font-weight: 700;
      margin: 0;
      color: #ffffff;
      line-height: 1.3;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    :host-context(body.light-theme) .card-title {
      color: #0f172a;
    }

    .card-author {
      font-size: 0.88rem;
      color: #94a3b8;
      margin: 0.25rem 0 0 0;
    }

    .card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: auto;
    }

    .card-price {
      font-size: 1.15rem;
      font-weight: 700;
      color: #fbbf24;
    }

    :host-context(body.light-theme) .card-price {
      color: #d97706;
    }

    .card-date {
      font-size: 0.8rem;
      color: #64748b;
      font-weight: 500;
    }

    /* Admin options inside card */
    .card-actions {
      position: absolute;
      bottom: 12px;
      right: 12px;
      display: flex;
      gap: 0.25rem;
      opacity: 0;
      transform: translateY(8px);
      transition: all 0.25s ease;
      z-index: 3;
    }

    .book-card-item:hover .card-actions {
      opacity: 1;
      transform: translateY(0);
    }

    .action-btn {
      width: 32px;
      height: 32px;
      line-height: 32px;
      background: rgba(15, 23, 42, 0.8) !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      backdrop-filter: blur(4px);
    }

    .action-btn mat-icon {
      font-size: 1.1rem;
      width: 1.1rem;
      height: 1.1rem;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    :host-context(body.light-theme) .action-btn {
      background: rgba(255, 255, 255, 0.9) !important;
      border: 1px solid rgba(0, 0, 0, 0.05) !important;
    }

    /* TABLE VIEW STYLES */
    .table-wrapper {
      border-radius: 16px;
      overflow-x: auto;
      margin-bottom: 2rem;
      animation: fadeInUp 0.4s ease-out;
    }

    .responsive-table {
      width: 100%;
      background: transparent !important;
      border-collapse: collapse;
    }

    .bold-text {
      font-weight: 600;
      color: #ffffff;
    }

    :host-context(body.light-theme) .bold-text {
      color: #0f172a;
    }

    .table-cat-badge {
      font-size: 0.75rem;
      font-weight: 600;
      padding: 0.2rem 0.5rem;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      color: #94a3b8;
      border-radius: 6px;
    }

    :host-context(body.light-theme) .table-cat-badge {
      background: rgba(0, 0, 0, 0.02);
      border: 1px solid rgba(0, 0, 0, 0.06);
      color: #475569;
    }

    .price-cell {
      font-weight: 700;
      color: #fbbf24;
    }

    :host-context(body.light-theme) .price-cell {
      color: #d97706;
    }

    .table-status-chip {
      font-size: 0.75rem;
      font-weight: 600;
      padding: 0.2rem 0.5rem;
      border-radius: 6px;
    }

    .table-status-chip.available {
      background: rgba(74, 222, 128, 0.1);
      color: #4ade80;
    }

    .table-status-chip.borrowed {
      background: rgba(251, 113, 133, 0.1);
      color: #fb7185;
    }

    :host-context(body.light-theme) .table-status-chip.available {
      background: rgba(22, 163, 74, 0.08);
      color: #16a34a;
    }

    :host-context(body.light-theme) .table-status-chip.borrowed {
      background: rgba(225, 29, 72, 0.08);
      color: #be123c;
    }

    .actions-header {
      text-align: right !important;
      padding-right: 24px !important;
    }

    .actions-cell {
      display: flex;
      justify-content: flex-end;
      gap: 0.25rem;
      padding-right: 16px !important;
    }

    .actions-cell button {
      width: 36px;
      height: 36px;
      line-height: 36px;
    }

    .action-btn-normal { color: #94a3b8; }
    .action-btn-accent { color: #06b6d4; }
    .action-btn-warn { color: #ef4444; }

    ::ng-deep .mat-mdc-table {
      --mdc-theme-background: transparent;
    }

    ::ng-deep .mat-mdc-header-row {
      background: rgba(255, 255, 255, 0.02) !important;
    }

    :host-context(body.light-theme) ::ng-deep .mat-mdc-header-row {
      background: rgba(0, 0, 0, 0.01) !important;
    }

    ::ng-deep th.mat-mdc-header-cell {
      color: #64748b !important;
      font-weight: 700 !important;
      font-size: 0.8rem !important;
      text-transform: uppercase !important;
      letter-spacing: 0.05em !important;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
    }

    :host-context(body.light-theme) ::ng-deep th.mat-mdc-header-cell {
      color: #475569 !important;
      border-bottom: 1px solid rgba(0, 0, 0, 0.06) !important;
    }

    ::ng-deep td.mat-mdc-cell {
      color: #e2e8f0 !important;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05) !important;
      font-size: 0.925rem !important;
    }

    :host-context(body.light-theme) ::ng-deep td.mat-mdc-cell {
      color: #334155 !important;
      border-bottom: 1px solid rgba(0, 0, 0, 0.04) !important;
    }

    .table-row-hover:hover {
      background: rgba(255, 255, 255, 0.02) !important;
    }

    :host-context(body.light-theme) .table-row-hover:hover {
      background: rgba(0, 0, 0, 0.01) !important;
    }

    /* EMPTY STATE STYLES */
    .empty-state-card {
      padding: 3rem 2rem;
      border-radius: 24px;
      text-align: center;
      max-width: 500px;
      margin: 3rem auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      animation: scaleUp 0.3s ease-out;
    }

    .empty-icon-circle {
      width: 70px;
      height: 70px;
      border-radius: 50%;
      background: rgba(6, 182, 212, 0.1);
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .empty-icon-circle mat-icon {
      font-size: 2.5rem;
      width: 2.5rem;
      height: 2.5rem;
      color: #06b6d4;
    }

    .empty-state-card h2 {
      font-size: 1.5rem;
      font-weight: 700;
      margin: 0;
      color: #ffffff;
    }

    :host-context(body.light-theme) .empty-state-card h2 {
      color: #0f172a;
    }

    .empty-state-card p {
      color: #94a3b8;
      font-size: 0.95rem;
      line-height: 1.6;
      margin: 0.5rem 0 1.5rem 0;
    }

    .empty-actions {
      display: flex;
      gap: 1rem;
    }

    .clear-filters-btn {
      color: #94a3b8;
      border-radius: 8px;
    }

    .empty-add-btn {
      border-radius: 8px;
      background: #06b6d4;
      color: #ffffff !important;
    }

    /* Keyframes */
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(12px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes scaleUp {
      from {
        opacity: 0;
        transform: scale(0.97);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }
  `]
})
export class BookListComponent implements OnInit {
  private readonly bookService = inject(BookService);
  private readonly authService = inject(AuthService);
  private readonly notification = inject(NotificationService);
  private readonly dialog = inject(MatDialog);
  private readonly route = inject(ActivatedRoute);

  books: BookModel[] = [];
  filteredBooks: BookModel[] = [];
  categories: string[] = ['All'];
  
  isLoading = false;
  searchQuery = '';
  selectedCategory = 'All';
  viewMode: 'grid' | 'table' = 'grid';
  displayedColumns = ['title', 'author', 'category', 'price', 'publishedDate', 'status', 'actions'];

  get isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  ngOnInit(): void {
    this.loadBooks();

    // Check queryParams for automatic Add modal launch (e.g. from sidebar navigation)
    this.route.queryParams.subscribe((params) => {
      if (params['action'] === 'add' && this.isAdmin) {
        // Run asynchronously to allow UI to compile first
        setTimeout(() => this.openAddBook(), 200);
      }
    });
  }

  loadBooks(): void {
    this.isLoading = true;
    this.bookService.getAllBooks().subscribe({
      next: (data) => {
        this.books = data || [];
        this.extractCategories();
        this.applySearchAndFilter();
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  extractCategories(): void {
    const cats = this.books.map((b) => b.category.trim());
    const uniqueCats = Array.from(new Set(cats)).filter((c) => !!c);
    
    // Sort and set categories
    this.categories = ['All', ...uniqueCats.sort()];
  }

  applySearchAndFilter(): void {
    let result = [...this.books];

    // 1. Filter by category
    if (this.selectedCategory !== 'All') {
      result = result.filter(
        (b) => b.category.toLowerCase() === this.selectedCategory.toLowerCase()
      );
    }

    // 2. Filter by search query
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase().trim();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q)
      );
    }

    this.filteredBooks = result;
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.applySearchAndFilter();
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.applySearchAndFilter();
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedCategory = 'All';
    this.applySearchAndFilter();
  }

  trackByBookId(index: number, book: BookModel): number {
    return book.id;
  }

  // DIALOG CONTROLS

  openDetails(book: BookModel): void {
    this.dialog.open(BookDetailsComponent, {
      data: book,
      width: '460px',
      panelClass: 'glassmorphism-dialog-overlay'
    });
  }

  openAddBook(): void {
    const dialogRef = this.dialog.open(AddBookComponent, {
      width: '480px',
      panelClass: 'glassmorphism-dialog-overlay',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe((success) => {
      if (success) {
        this.loadBooks();
      }
    });
  }

  openEditBook(book: BookModel, event?: Event): void {
    if (event) {
      event.stopPropagation(); // Avoid triggering details card popup
    }

    const dialogRef = this.dialog.open(EditBookComponent, {
      data: book,
      width: '480px',
      panelClass: 'glassmorphism-dialog-overlay',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe((success) => {
      if (success) {
        this.loadBooks();
      }
    });
  }

  deleteBook(book: BookModel, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete Book',
        message: `Are you sure you want to permanently delete "${book.title}" from the library catalog? This action cannot be undone.`
      },
      width: '400px',
      panelClass: 'glassmorphism-dialog-overlay'
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        this.isLoading = true;
        this.bookService.deleteBook(book.id).subscribe({
          next: () => {
            this.isLoading = false;
            this.notification.showSuccess('Book deleted successfully');
            this.loadBooks();
          },
          error: () => {
            this.isLoading = false;
          }
        });
      }
    });
  }
}
