import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';

import { HeaderComponent } from './layout/header/header.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { FooterComponent } from './layout/footer/footer.component';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    MatSidenavModule,
    HeaderComponent,
    SidebarComponent,
    FooterComponent
  ],
  template: `
    <ng-container *ngIf="isAuthenticated; else guestLayout">
      <div class="app-layout-wrapper">
        <!-- Responsive Sidenav Shell -->
        <app-header (toggleSidebar)="sidenav.toggle()"></app-header>
        
        <mat-sidenav-container class="sidenav-container">
          <mat-sidenav #sidenav mode="side" opened="true" class="app-sidenav">
            <app-sidebar></app-sidebar>
          </mat-sidenav>
          
          <mat-sidenav-content class="sidenav-content">
            <main class="main-content">
              <router-outlet></router-outlet>
            </main>
            <app-footer></app-footer>
          </mat-sidenav-content>
        </mat-sidenav-container>
      </div>
    </ng-container>

    <!-- Guest layout (Login/Register) has no sidenav overlays -->
    <ng-template #guestLayout>
      <div class="guest-layout-wrapper">
        <router-outlet></router-outlet>
      </div>
    </ng-template>
  `,
  styles: [`
    .app-layout-wrapper {
      display: flex;
      flex-direction: column;
      height: 100vh;
      width: 100vw;
      overflow: hidden;
    }

    .sidenav-container {
      flex: 1;
      height: calc(100vh - 70px) !important;
      margin-top: 70px;
      background: #090d16 !important; /* Deep space slate */
    }

    :host-context(body.light-theme) .sidenav-container {
      background: #f1f5f9 !important; /* Soft slate gray */
    }

    .app-sidenav {
      width: 250px;
      border: none !important;
      background: #0f172a !important;
    }

    :host-context(body.light-theme) .app-sidenav {
      background: #f8fafc !important;
    }

    .sidenav-content {
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow-y: auto;
      background: transparent !important;
    }

    .main-content {
      flex: 1;
      min-height: calc(100vh - 120px);
    }

    .guest-layout-wrapper {
      min-height: 100vh;
      width: 100vw;
    }
  `]
})
export class AppComponent {
  private readonly authService = inject(AuthService);

  get isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }
}
