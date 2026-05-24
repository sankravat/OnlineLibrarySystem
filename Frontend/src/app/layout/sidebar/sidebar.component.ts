import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatListModule, MatIconModule, MatButtonModule],
  template: `
    <div class="sidebar-container">
      <div class="sidebar-user-section" *ngIf="isAuthenticated">
        <div class="avatar-large">
          {{ getUserInitials() }}
        </div>
        <div class="user-meta">
          <p class="name">{{ userFullName }}</p>
          <span class="role-badge" [ngClass]="userRole?.toLowerCase() || 'user'">
            {{ userRole }}
          </span>
        </div>
      </div>

      <hr class="sidebar-divider" *ngIf="isAuthenticated" />

      <mat-nav-list class="nav-list">
        <!-- Common Navs -->
        <a mat-list-item routerLink="/books" routerLinkActive="active-item" class="nav-item">
          <mat-icon matListItemIcon class="nav-icon">library_books</mat-icon>
          <span matListItemTitle class="nav-title">Book Catalog</span>
        </a>

        <!-- Admin Only Navs -->
        <ng-container *ngIf="isAdmin">
          <div class="admin-section-header">
            <span>Administration</span>
          </div>

          <a mat-list-item routerLink="/books" [queryParams]="{ action: 'add' }" routerLinkActive="active-item" class="nav-item">
            <mat-icon matListItemIcon class="nav-icon admin-icon">add_circle</mat-icon>
            <span matListItemTitle class="nav-title">Add New Book</span>
          </a>
        </ng-container>
      </mat-nav-list>

      <div class="sidebar-footer">
        <button mat-button class="logout-btn" (click)="logout()" *ngIf="isAuthenticated">
          <mat-icon>logout</mat-icon>
          <span>Logout</span>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .sidebar-container {
      display: flex;
      flex-direction: column;
      height: calc(100vh - 70px);
      background: #0f172a; /* Slate 900 matches shell */
      border-right: 1px solid rgba(255, 255, 255, 0.08);
      padding: 1.5rem 1rem;
      box-sizing: border-box;
    }

    :host-context(body.light-theme) .sidebar-container {
      background: #f8fafc;
      border-right: 1px solid rgba(0, 0, 0, 0.06);
    }

    .sidebar-user-section {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.5rem 0.5rem 1rem 0.5rem;
    }

    .avatar-large {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      background: linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%);
      color: #ffffff;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 1.2rem;
      font-weight: 700;
      box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
    }

    .user-meta {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .user-meta .name {
      margin: 0;
      font-weight: 600;
      font-size: 0.95rem;
      color: #f1f5f9;
      letter-spacing: -0.01em;
    }

    :host-context(body.light-theme) .user-meta .name {
      color: #1e293b;
    }

    .role-badge {
      font-size: 0.72rem;
      font-weight: 600;
      padding: 0.15rem 0.5rem;
      border-radius: 6px;
      width: fit-content;
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }

    .role-badge.admin {
      background: rgba(239, 68, 68, 0.15);
      color: #f87171;
      border: 1px solid rgba(239, 68, 68, 0.2);
    }

    .role-badge.user {
      background: rgba(59, 130, 246, 0.15);
      color: #60a5fa;
      border: 1px solid rgba(59, 130, 246, 0.2);
    }

    :host-context(body.light-theme) .role-badge.admin {
      background: rgba(239, 68, 68, 0.1);
      color: #b91c1c;
      border: 1px solid rgba(239, 68, 68, 0.15);
    }

    :host-context(body.light-theme) .role-badge.user {
      background: rgba(59, 130, 246, 0.1);
      color: #1d4ed8;
      border: 1px solid rgba(59, 130, 246, 0.15);
    }

    .sidebar-divider {
      border: 0;
      height: 1px;
      background: rgba(255, 255, 255, 0.08);
      margin: 0.5rem 0 1.5rem 0;
    }

    :host-context(body.light-theme) .sidebar-divider {
      background: rgba(0, 0, 0, 0.06);
    }

    .nav-list {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      padding: 0;
    }

    .nav-item {
      border-radius: 10px !important;
      color: #94a3b8 !important;
      margin-bottom: 0.25rem;
      transition: all 0.2s ease !important;
    }

    :host-context(body.light-theme) .nav-item {
      color: #475569 !important;
    }

    .nav-item:hover {
      background: rgba(255, 255, 255, 0.04) !important;
      color: #f8fafc !important;
    }

    :host-context(body.light-theme) .nav-item:hover {
      background: rgba(0, 0, 0, 0.03) !important;
      color: #0f172a !important;
    }

    .nav-icon {
      color: #94a3b8;
      transition: transform 0.2s ease;
    }

    :host-context(body.light-theme) .nav-icon {
      color: #64748b;
    }

    .nav-item:hover .nav-icon {
      transform: scale(1.15);
      color: #a855f7;
    }

    .nav-title {
      font-weight: 500;
      font-size: 0.95rem;
    }

    /* Active Link Styling */
    .active-item {
      background: linear-gradient(135deg, rgba(168, 85, 247, 0.15) 0%, rgba(6, 182, 212, 0.15) 100%) !important;
      color: #ffffff !important;
      border: 1px solid rgba(168, 85, 247, 0.2);
    }

    .active-item .nav-icon {
      color: #06b6d4 !important;
    }

    :host-context(body.light-theme) .active-item {
      background: linear-gradient(135deg, rgba(168, 85, 247, 0.08) 0%, rgba(6, 182, 212, 0.08) 100%) !important;
      color: #0f172a !important;
      border: 1px solid rgba(168, 85, 247, 0.15);
    }

    .admin-section-header {
      padding: 1.5rem 0.5rem 0.5rem 0.5rem;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #64748b;
    }

    .sidebar-footer {
      margin-top: auto;
      padding-top: 1rem;
    }

    .logout-btn {
      width: 100%;
      border-radius: 8px;
      color: #f43f5e !important; /* Rose Red */
      display: flex;
      justify-content: flex-start;
      gap: 0.75rem;
      padding: 0.5rem 0.75rem;
      transition: background 0.2s ease;
    }

    .logout-btn:hover {
      background: rgba(244, 63, 94, 0.08) !important;
    }
  `]
})
export class SidebarComponent {
  private readonly authService = inject(AuthService);

  get isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  get userFullName(): string {
    return this.authService.getUserFullName();
  }

  get userRole(): string | null {
    return this.authService.getUserRole();
  }

  get isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  getUserInitials(): string {
    const name = this.userFullName;
    if (!name) return 'U';
    const parts = name.split(' ');
    if (parts.length > 1) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name[0].toUpperCase();
  }

  logout(): void {
    this.authService.logout();
  }
}
