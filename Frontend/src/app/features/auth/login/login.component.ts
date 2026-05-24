import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="auth-wrapper">
      <div class="background-gradients">
        <div class="blob-1"></div>
        <div class="blob-2"></div>
      </div>
      
      <mat-card class="auth-card glass-panel">
        <div class="auth-header">
          <div class="logo-circle">
            <mat-icon>library_books</mat-icon>
          </div>
          <h1>Welcome Back</h1>
          <p class="auth-subtitle">Sign in to continue to LibFlow</p>
        </div>

        <mat-card-content>
          <!-- Reactive Login Form -->
          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="auth-form">
            <!-- Username Input -->
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Username</mat-label>
              <input matInput formControlName="username" placeholder="Enter username" autocomplete="username" />
              <mat-icon matSuffix class="input-icon">person</mat-icon>
              <mat-error *ngIf="loginForm.get('username')?.hasError('required')">
                Username is required
              </mat-error>
            </mat-form-field>

            <!-- Password Input -->
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Password</mat-label>
              <input matInput [type]="hidePassword ? 'password' : 'text'" formControlName="password" placeholder="Enter password" autocomplete="current-password" />
              <button type="button" mat-icon-button matSuffix (click)="hidePassword = !hidePassword" [attr.aria-label]="'Hide password'" [attr.aria-pressed]="hidePassword" tabindex="-1">
                <mat-icon>{{ hidePassword ? 'visibility_off' : 'visibility' }}</mat-icon>
              </button>
              <mat-error *ngIf="loginForm.get('password')?.hasError('required')">
                Password is required
              </mat-error>
            </mat-form-field>

            <!-- Submit Button -->
            <button mat-flat-button color="accent" type="submit" class="auth-submit-btn" [disabled]="loginForm.invalid || isLoading">
              <span *ngIf="!isLoading">Login</span>
              <mat-spinner diameter="24" color="primary" *ngIf="isLoading"></mat-spinner>
            </button>
          </form>
        </mat-card-content>

        <div class="auth-footer">
          <p>Don't have an account? <a routerLink="/auth/register">Register here</a></p>
          <div class="demo-notice">
            <p class="demo-title">💡 Developer Accounts Loaded:</p>
            <p>Admin Login: <strong>admin</strong> / <strong>admin&#64;123</strong></p>
          </div>
        </div>
      </mat-card>
    </div>
  `,
  styles: [`
    .auth-wrapper {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      width: 100vw;
      overflow: hidden;
      background: #090d16; /* Extremely dark deep violet */
      box-sizing: border-box;
      padding: 1.5rem;
    }

    /* Ambient Glowing Blobs */
    .background-gradients {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 1;
      overflow: hidden;
    }

    .blob-1 {
      position: absolute;
      width: 500px;
      height: 500px;
      background: radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, rgba(0,0,0,0) 70%);
      top: -100px;
      right: -100px;
      border-radius: 50%;
      filter: blur(40px);
    }

    .blob-2 {
      position: absolute;
      width: 600px;
      height: 600px;
      background: radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, rgba(0,0,0,0) 70%);
      bottom: -150px;
      left: -150px;
      border-radius: 50%;
      filter: blur(50px);
    }

    .auth-card {
      width: 100%;
      max-width: 440px;
      z-index: 2;
      border-radius: 24px;
      box-sizing: border-box;
      animation: scaleUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .glass-panel {
      background: rgba(15, 23, 42, 0.65) !important;
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4) !important;
    }

    :host-context(body.light-theme) .auth-wrapper {
      background: #f1f5f9;
    }

    :host-context(body.light-theme) .blob-1 {
      background: radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, rgba(0,0,0,0) 70%);
    }

    :host-context(body.light-theme) .blob-2 {
      background: radial-gradient(circle, rgba(6, 182, 212, 0.08) 0%, rgba(0,0,0,0) 70%);
    }

    :host-context(body.light-theme) .glass-panel {
      background: rgba(255, 255, 255, 0.75) !important;
      border: 1px solid rgba(0, 0, 0, 0.06) !important;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08) !important;
    }

    .auth-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      margin-top: 1rem;
      margin-bottom: 2rem;
    }

    .logo-circle {
      width: 60px;
      height: 60px;
      border-radius: 18px;
      background: linear-gradient(135deg, #a855f7 0%, #06b6d4 100%);
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: 1.25rem;
      box-shadow: 0 8px 20px rgba(6, 182, 212, 0.3);
    }

    .logo-circle mat-icon {
      font-size: 2.25rem;
      width: 2.25rem;
      height: 2.25rem;
      color: #ffffff;
    }

    .auth-header h1 {
      font-size: 1.85rem;
      font-weight: 700;
      margin: 0;
      letter-spacing: -0.02em;
      color: #f8fafc;
    }

    :host-context(body.light-theme) .auth-header h1 {
      color: #0f172a;
    }

    .auth-subtitle {
      color: #94a3b8;
      font-size: 0.95rem;
      margin: 0.35rem 0 0 0;
    }

    .auth-form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .full-width {
      width: 100%;
    }

    .input-icon {
      color: #64748b;
    }

    .auth-submit-btn {
      height: 50px;
      border-radius: 10px;
      font-size: 1.05rem;
      font-weight: 600;
      background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%);
      color: #ffffff !important;
      border: none;
      box-shadow: 0 4px 14px rgba(6, 182, 212, 0.3);
      transition: all 0.2s ease;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: 0.5rem;
    }

    .auth-submit-btn:not(:disabled):hover {
      box-shadow: 0 4px 18px rgba(6, 182, 212, 0.5);
      transform: translateY(-1px);
    }

    .auth-submit-btn:disabled {
      background: rgba(255, 255, 255, 0.08);
      color: rgba(255, 255, 255, 0.3) !important;
      box-shadow: none;
    }

    :host-context(body.light-theme) .auth-submit-btn:disabled {
      background: rgba(0, 0, 0, 0.06);
      color: rgba(0, 0, 0, 0.25) !important;
    }

    .auth-footer {
      text-align: center;
      margin-top: 1.5rem;
      color: #94a3b8;
      font-size: 0.9rem;
    }

    .auth-footer a {
      color: #06b6d4;
      font-weight: 600;
      text-decoration: none;
      transition: color 0.2s ease;
      cursor: pointer;
    }

    .auth-footer a:hover {
      color: #22d3ee;
      text-decoration: underline;
    }

    .demo-notice {
      margin-top: 1.25rem;
      padding: 0.75rem;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px dashed rgba(255, 255, 255, 0.08);
      font-size: 0.8rem;
      color: #94a3b8;
      text-align: left;
    }

    :host-context(body.light-theme) .demo-notice {
      background: rgba(0, 0, 0, 0.01);
      border: 1px dashed rgba(0, 0, 0, 0.08);
    }

    .demo-title {
      font-weight: 600;
      color: #fbbf24;
      margin: 0 0 0.25rem 0;
    }

    :host-context(body.light-theme) .demo-title {
      color: #b45309;
    }

    .demo-notice p {
      margin: 0;
    }

    @keyframes scaleUp {
      from {
        opacity: 0;
        transform: scale(0.96);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }
  `]
})
export class LoginComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly notification = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  loginForm!: FormGroup;
  isLoading = false;
  hidePassword = true;
  returnUrl = '/books';

  ngOnInit(): void {
    // Scaffold reactive form with basic validations
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });

    // Check query params for redirected url
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/books';

    // If already logged in, redirect away
    if (this.authService.isAuthenticated()) {
      this.router.navigate([this.returnUrl]);
    }
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    this.isLoading = true;
    this.authService.login(this.loginForm.value).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.isSuccess) {
          this.notification.showSuccess(`Welcome back, ${res.fullName || 'User'}!`);
          this.router.navigate([this.returnUrl]);
        } else {
          this.notification.showError(res.message || 'Login failed');
        }
      },
      error: () => {
        this.isLoading = false;
        // Global error interceptor handles displaying specific API validation toast alerts
      }
    });
  }
}
