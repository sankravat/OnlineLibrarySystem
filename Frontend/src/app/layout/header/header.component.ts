import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatTooltipModule
  ],
  template: `
    <mat-toolbar class="app-header glassmorphism">
      <div class="header-left">
        <button mat-icon-button (click)="onToggleSidebar()" class="menu-toggle-btn" *ngIf="isAuthenticated">
          <mat-icon>menu</mat-icon>
        </button>
        <div class="logo-container" routerLink="/books">
          <mat-icon class="logo-icon">library_books</mat-icon>
          <span class="logo-text">LibFlow</span>
        </div>
      </div>

      <div class="header-right">
        <!-- Theme Toggle Button -->
        <button mat-icon-button (click)="toggleTheme()" [matTooltip]="isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'" class="action-icon-btn">
          <mat-icon>{{ isDarkMode ? 'light_mode' : 'dark_mode' }}</mat-icon>
        </button>

        <ng-container *ngIf="isAuthenticated; else guestControls">
          <!-- User Profile Dropdown Menu -->
          <div class="user-profile-trigger" [matMenuTriggerFor]="profileMenu">
            <div class="avatar-badge">
              {{ getUserInitials() }}
            </div>
            <span class="username-display">{{ userFullName }}</span>
            <mat-icon class="dropdown-chevron">keyboard_arrow_down</mat-icon>
          </div>

          <mat-menu #profileMenu="matMenu" xPosition="before" class="profile-dropdown-menu">
            <div class="user-details-header">
              <p class="user-name">{{ userFullName }}</p>
              <span class="user-role-badge" [ngClass]="userRole?.toLowerCase() || 'user'">
                {{ userRole }}
              </span>
            </div>
            
            <hr class="menu-divider" />
            
            <button mat-menu-item routerLink="/books">
              <mat-icon>dashboard</mat-icon>
              <span>Catalog Catalog</span>
            </button>
            
            <button mat-menu-item (click)="logout()" class="logout-menu-item">
              <mat-icon class="logout-icon">logout</mat-icon>
              <span class="logout-text">Logout</span>
            </button>
          </mat-menu>
        </ng-container>

        <ng-template #guestControls>
          <div class="guest-actions">
            <button mat-button routerLink="/auth/login" class="nav-login-btn">Login</button>
            <button mat-flat-button color="accent" routerLink="/auth/register" class="nav-register-btn">Register</button>
          </div>
        </ng-template>
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .app-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 1.5rem;
      height: 70px;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      transition: all 0.3s ease;
    }

    .glassmorphism {
      background: rgba(15, 23, 42, 0.65) !important; /* Semi-transparent dark slate */
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }

    /* Light Theme override handled globally via body.light-theme */
    :host-context(body.light-theme) .app-header {
      background: rgba(255, 255, 255, 0.7) !important;
      border-bottom: 1px solid rgba(0, 0, 0, 0.06);
      color: #1e293b;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .menu-toggle-btn {
      color: #94a3b8;
    }
    
    :host-context(body.light-theme) .menu-toggle-btn {
      color: #475569;
    }

    .logo-container {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
      user-select: none;
    }

    .logo-icon {
      font-size: 2.25rem;
      width: 2.25rem;
      height: 2.25rem;
      background: linear-gradient(135deg, #a855f7 0%, #06b6d4 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 2px 8px rgba(6, 182, 212, 0.3));
    }

    .logo-text {
      font-size: 1.5rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      background: linear-gradient(135deg, #ffffff 30%, #e2e8f0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    :host-context(body.light-theme) .logo-text {
      background: linear-gradient(135deg, #0f172a 30%, #334155 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 1.25rem;
    }

    .action-icon-btn {
      color: #94a3b8;
    }

    :host-context(body.light-theme) .action-icon-btn {
      color: #475569;
    }

    /* User triggering controls */
    .user-profile-trigger {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      cursor: pointer;
      padding: 0.4rem 0.8rem;
      border-radius: 9999px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      background: rgba(255, 255, 255, 0.03);
      transition: all 0.2s ease;
      user-select: none;
    }

    .user-profile-trigger:hover {
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(255, 255, 255, 0.15);
    }

    :host-context(body.light-theme) .user-profile-trigger {
      border: 1px solid rgba(0, 0, 0, 0.06);
      background: rgba(0, 0, 0, 0.02);
    }
    
    :host-context(body.light-theme) .user-profile-trigger:hover {
      background: rgba(0, 0, 0, 0.05);
    }

    .avatar-badge {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
      color: #ffffff;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
      box-shadow: 0 2px 8px rgba(139, 92, 246, 0.4);
    }

    .username-display {
      font-size: 0.9rem;
      font-weight: 500;
      color: #f1f5f9;
    }

    :host-context(body.light-theme) .username-display {
      color: #1e293b;
    }

    .dropdown-chevron {
      color: #94a3b8;
      font-size: 1.25rem;
      width: 1.25rem;
      height: 1.25rem;
      margin-left: -2px;
    }

    .guest-actions {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .nav-login-btn {
      color: #e2e8f0;
      font-weight: 500;
    }

    :host-context(body.light-theme) .nav-login-btn {
      color: #334155;
    }

    .nav-register-btn {
      border-radius: 8px;
      font-weight: 500;
      padding: 0 1.25rem;
      background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%);
      color: #ffffff !important;
      box-shadow: 0 4px 12px rgba(6, 182, 212, 0.3);
      border: none;
      transition: all 0.2s ease;
    }

    .nav-register-btn:hover {
      box-shadow: 0 4px 16px rgba(6, 182, 212, 0.5);
      transform: translateY(-1px);
    }

    /* Menu styling is placed in styles.css globally to target overlay classes easily */
  `]
})
export class HeaderComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
  
  private readonly authService = inject(AuthService);
  
  isDarkMode = true;

  constructor() {
    this.restoreTheme();
  }

  get isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  get userFullName(): string {
    return this.authService.getUserFullName();
  }

  get userRole(): string | null {
    return this.authService.getUserRole();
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

  onToggleSidebar(): void {
    this.toggleSidebar.emit();
  }

  logout(): void {
    this.authService.logout();
  }

  // Theme Management
  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    this.applyTheme();
    localStorage.setItem('theme_preference', this.isDarkMode ? 'dark' : 'light');
  }

  private restoreTheme(): void {
    const savedTheme = localStorage.getItem('theme_preference');
    if (savedTheme === 'light') {
      this.isDarkMode = false;
    }
    this.applyTheme();
  }

  private applyTheme(): void {
    if (this.isDarkMode) {
      document.body.classList.remove('light-theme');
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
      document.body.classList.add('light-theme');
    }
  }
}
