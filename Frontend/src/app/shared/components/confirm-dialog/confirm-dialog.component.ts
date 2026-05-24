import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export interface ConfirmDialogData {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
}

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <div class="dialog-card">
      <div class="dialog-header">
        <mat-icon class="warn-icon">warning</mat-icon>
        <h2 mat-dialog-title>{{ data.title }}</h2>
      </div>
      
      <mat-dialog-content class="dialog-content">
        <p>{{ data.message }}</p>
      </mat-dialog-content>
      
      <mat-dialog-actions class="dialog-actions">
        <button mat-button (click)="onCancel()" class="cancel-btn">
          {{ data.cancelText || 'Cancel' }}
        </button>
        <button mat-flat-button color="warn" (click)="onConfirm()" class="confirm-btn">
          {{ data.confirmText || 'Delete' }}
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .dialog-card {
      padding: 1.5rem;
      border-radius: 16px;
      background: #1e293b; /* Sleek dark slate */
      color: #f8fafc;
      border: 1px solid rgba(255, 255, 255, 0.08);
      max-width: 400px;
    }

    .dialog-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }

    .dialog-header h2 {
      margin: 0;
      font-size: 1.35rem;
      font-weight: 600;
      color: #f8fafc;
      letter-spacing: -0.01em;
    }

    .warn-icon {
      color: #ef4444; /* Vivid Red */
      font-size: 2rem;
      width: 2rem;
      height: 2rem;
    }

    .dialog-content {
      color: #94a3b8; /* Cool Muted gray */
      font-size: 0.975rem;
      line-height: 1.5;
      margin-bottom: 1.5rem;
    }

    .dialog-actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.75rem;
      padding: 0;
      margin: 0;
    }

    .cancel-btn {
      color: #94a3b8;
      border-radius: 8px;
      font-weight: 500;
      transition: all 0.2s ease;
    }

    .cancel-btn:hover {
      background: rgba(255, 255, 255, 0.05);
      color: #f8fafc;
    }

    .confirm-btn {
      border-radius: 8px;
      font-weight: 500;
      padding: 0 1.25rem;
      background: #ef4444; /* Solid warning red */
      color: #ffffff;
      transition: all 0.2s ease;
    }

    .confirm-btn:hover {
      background: #dc2626;
      box-shadow: 0 0 12px rgba(239, 68, 68, 0.4);
    }
  `]
})
export class ConfirmDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<ConfirmDialogComponent>);

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: ConfirmDialogData
  ) {}

  onConfirm(): void {
    this.dialogRef.close(true);
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
