import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="app-footer">
      <div class="footer-content">
        <p>&copy; {{ currentYear }} LibFlow. All rights reserved.</p>
        <div class="footer-links">
          <a>Terms of Service</a>
          <span class="bullet">&bull;</span>
          <a>Privacy Policy</a>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .app-footer {
      height: 50px;
      display: flex;
      justify-content: center;
      align-items: center;
      background: rgba(15, 23, 42, 0.95);
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      color: #64748b;
      font-size: 0.8rem;
      z-index: 10;
      position: relative;
    }

    :host-context(body.light-theme) .app-footer {
      background: #f8fafc;
      border-top: 1px solid rgba(0, 0, 0, 0.06);
      color: #64748b;
    }

    .footer-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      max-width: 1200px;
      padding: 0 1.5rem;
    }

    .footer-content p {
      margin: 0;
      font-weight: 400;
    }

    .footer-links {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .footer-links a {
      cursor: pointer;
      transition: color 0.2s ease;
    }

    .footer-links a:hover {
      color: #94a3b8;
    }

    :host-context(body.light-theme) .footer-links a:hover {
      color: #0f172a;
    }

    .bullet {
      font-size: 0.5rem;
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
