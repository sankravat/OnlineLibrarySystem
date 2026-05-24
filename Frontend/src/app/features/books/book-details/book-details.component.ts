import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BookModel } from '../../../core/models/book.model';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <div class="details-card glass-panel">
      <div class="details-header">
        <div class="category-icon-wrapper">
          <mat-icon>{{ getCategoryIcon(book.category) }}</mat-icon>
        </div>
        <button mat-icon-button (click)="close()" class="close-btn">
          <mat-icon>close</mat-icon>
        </button>
      </div>

      <div class="details-body">
        <!-- Optional Cover Image -->
        <div class="details-cover-wrapper" *ngIf="book.imageUrl">
          <img [src]="book.imageUrl" alt="Book cover" class="details-cover-img" />
          <div class="details-cover-blur" [style.backgroundImage]="'url(' + book.imageUrl + ')'"></div>
        </div>

        <span class="category-tag">{{ book.category }}</span>
        <h1 class="book-title">{{ book.title }}</h1>
        <p class="book-author">by <span>{{ book.author }}</span></p>

        <div class="status-grid">
          <div class="status-box">
            <span class="label">Status</span>
            <span class="value availability-badge" [ngClass]="book.isAvailable ? 'available' : 'borrowed'">
              {{ book.isAvailable ? 'Available' : 'Unavailable' }}
            </span>
          </div>

          <div class="status-box">
            <span class="label">Price</span>
            <span class="value price">{{ book.price | currency:'INR':'symbol':'1.2-2' }}</span>
          </div>
        </div>

        <hr class="card-divider" />

        <div class="meta-info">
          <div class="info-row">
            <mat-icon class="meta-icon">calendar_today</mat-icon>
            <div>
              <span class="meta-label">Published Date</span>
              <p class="meta-value">{{ book.publishedDate | date:'longDate' }}</p>
            </div>
          </div>

          <div class="info-row" *ngIf="book.createdAt">
            <mat-icon class="meta-icon">history</mat-icon>
            <div>
              <span class="meta-label">Added to Library</span>
              <p class="meta-value">{{ book.createdAt | date:'medium' }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="details-actions">
        <button mat-flat-button color="accent" (click)="close()" class="action-btn">
          Back to Catalog
        </button>
      </div>
    </div>
  `,
  styles: [`
    .details-card {
      padding: 2rem;
      border-radius: 24px;
      color: #f8fafc;
      width: 100%;
      max-width: 460px;
      box-sizing: border-box;
      position: relative;
    }

    .details-cover-wrapper {
      position: relative;
      width: 100%;
      height: 220px;
      border-radius: 16px;
      overflow: hidden;
      margin-bottom: 1.5rem;
      border: 1px solid rgba(255, 255, 255, 0.08);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
      display: flex;
      justify-content: center;
      align-items: center;
      background: #090d16;
    }

    body.light-theme .details-cover-wrapper {
      border: 1px solid rgba(0, 0, 0, 0.06);
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
      background: #f1f5f9;
    }

    .details-cover-img {
      max-height: 100%;
      max-width: 100%;
      object-fit: contain;
      z-index: 2;
      position: relative;
    }

    .details-cover-blur {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-size: cover;
      background-position: center;
      filter: blur(20px) brightness(0.4);
      opacity: 0.5;
      z-index: 1;
      transform: scale(1.1);
    }

    body.light-theme .details-cover-blur {
      filter: blur(25px) brightness(0.95);
      opacity: 0.25;
    }

    .glass-panel {
      background: rgba(15, 23, 42, 0.85) !important;
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5) !important;
    }

    :host-context(body.light-theme) .glass-panel {
      background: rgba(255, 255, 255, 0.95) !important;
      border: 1px solid rgba(0, 0, 0, 0.06) !important;
      color: #0f172a;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15) !important;
    }

    .details-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .category-icon-wrapper {
      width: 48px;
      height: 48px;
      border-radius: 14px;
      background: linear-gradient(135deg, #a855f7 0%, #06b6d4 100%);
      display: flex;
      justify-content: center;
      align-items: center;
      box-shadow: 0 4px 12px rgba(6, 182, 212, 0.3);
    }

    .category-icon-wrapper mat-icon {
      color: #ffffff;
      font-size: 1.5rem;
      width: 1.5rem;
      height: 1.5rem;
    }

    .close-btn {
      color: #94a3b8;
    }

    :host-context(body.light-theme) .close-btn {
      color: #64748b;
    }

    .details-body {
      display: flex;
      flex-direction: column;
    }

    .category-tag {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #06b6d4;
      margin-bottom: 0.5rem;
    }

    .book-title {
      font-size: 1.85rem;
      font-weight: 700;
      line-height: 1.25;
      margin: 0;
      letter-spacing: -0.02em;
      color: #ffffff;
    }

    :host-context(body.light-theme) .book-title {
      color: #0f172a;
    }

    .book-author {
      font-size: 1rem;
      color: #94a3b8;
      margin: 0.5rem 0 1.5rem 0;
    }

    .book-author span {
      color: #f1f5f9;
      font-weight: 500;
    }

    :host-context(body.light-theme) .book-author span {
      color: #334155;
    }

    /* Status Grid */
    .status-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .status-box {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.06);
      padding: 0.75rem 1rem;
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    :host-context(body.light-theme) .status-box {
      background: rgba(0, 0, 0, 0.02);
      border: 1px solid rgba(0, 0, 0, 0.04);
    }

    .status-box .label {
      font-size: 0.75rem;
      text-transform: uppercase;
      color: #64748b;
      font-weight: 600;
      letter-spacing: 0.05em;
    }

    .status-box .value {
      font-size: 1.15rem;
      font-weight: 700;
    }

    .availability-badge {
      font-size: 0.95rem;
      font-weight: 600;
      width: fit-content;
    }

    .availability-badge.available {
      color: #4ade80; /* Light emerald */
    }

    .availability-badge.borrowed {
      color: #fb7185; /* Light rose */
    }

    :host-context(body.light-theme) .availability-badge.available {
      color: #16a34a;
    }

    :host-context(body.light-theme) .availability-badge.borrowed {
      color: #e11d48;
    }

    .price {
      color: #fbbf24; /* Golden amber */
    }

    :host-context(body.light-theme) .price {
      color: #d97706;
    }

    .card-divider {
      border: 0;
      height: 1px;
      background: rgba(255, 255, 255, 0.08);
      margin: 1.5rem 0;
    }

    :host-context(body.light-theme) .card-divider {
      background: rgba(0, 0, 0, 0.06);
    }

    /* Meta Rows */
    .meta-info {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .info-row {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .meta-icon {
      color: #64748b;
    }

    .meta-label {
      font-size: 0.75rem;
      color: #64748b;
      font-weight: 500;
      display: block;
    }

    .meta-value {
      margin: 0;
      font-size: 0.95rem;
      font-weight: 500;
      color: #e2e8f0;
    }

    :host-context(body.light-theme) .meta-value {
      color: #334155;
    }

    .details-actions {
      display: flex;
    }

    .action-btn {
      width: 100%;
      height: 46px;
      border-radius: 10px;
      font-weight: 600;
      background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%);
      color: #ffffff !important;
      box-shadow: 0 4px 12px rgba(6, 182, 212, 0.3);
      border: none;
      transition: all 0.2s ease;
    }

    .action-btn:hover {
      box-shadow: 0 4px 16px rgba(6, 182, 212, 0.5);
      transform: translateY(-1px);
    }
  `]
})
export class BookDetailsComponent {
  private readonly dialogRef = inject(MatDialogRef<BookDetailsComponent>);
  
  constructor(
    @Inject(MAT_DIALOG_DATA) public book: BookModel
  ) {}

  close(): void {
    this.dialogRef.close();
  }

  getCategoryIcon(category: string): string {
    const cat = category ? category.toLowerCase() : '';
    if (cat.includes('fiction') || cat.includes('novel')) return 'auto_stories';
    if (cat.includes('science') || cat.includes('tech')) return 'science';
    if (cat.includes('program') || cat.includes('code') || cat.includes('soft')) return 'terminal';
    if (cat.includes('history') || cat.includes('biography')) return 'history_edu';
    if (cat.includes('kid') || cat.includes('child')) return 'child_care';
    return 'book';
  }
}
