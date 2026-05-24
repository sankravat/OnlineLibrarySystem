import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BookService } from '../../../core/services/book.service';
import { NotificationService } from '../../../core/services/notification.service';

// Custom validator to block future dates
export function futureDateValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  const selectedDate = new Date(control.value);
  const today = new Date();
  
  // Strip times for precise day comparison
  selectedDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  
  return selectedDate > today ? { futureDate: true } : null;
}

@Component({
  selector: 'app-add-book',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatIconModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="form-card glass-panel">
      <div class="form-header">
        <h2 mat-dialog-title>Add New Book</h2>
        <button mat-icon-button (click)="close(false)" class="close-btn">
          <mat-icon>close</mat-icon>
        </button>
      </div>

      <mat-dialog-content class="form-content">
        <!-- Reactive Form -->
        <form [formGroup]="bookForm" class="book-form-fields">
          <!-- Title Input -->
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Book Title</mat-label>
            <input matInput formControlName="title" placeholder="e.g. Clean Code" />
            <mat-icon matSuffix class="input-icon">title</mat-icon>
            <mat-error *ngIf="bookForm.get('title')?.hasError('required')">
              Title is required
            </mat-error>
          </mat-form-field>

          <!-- Author Input -->
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Author</mat-label>
            <input matInput formControlName="author" placeholder="e.g. Robert C. Martin" />
            <mat-icon matSuffix class="input-icon">person</mat-icon>
            <mat-error *ngIf="bookForm.get('author')?.hasError('required')">
              Author is required
            </mat-error>
          </mat-form-field>

          <!-- Category Input -->
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Category / Genre</mat-label>
            <input matInput formControlName="category" placeholder="e.g. Programming, Fiction, Science" />
            <mat-icon matSuffix class="input-icon">category</mat-icon>
            <mat-error *ngIf="bookForm.get('category')?.hasError('required')">
              Category is required
            </mat-error>
          </mat-form-field>

          <!-- Image URL Input -->
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Book Cover Image URL (Optional)</mat-label>
            <input matInput formControlName="imageUrl" placeholder="e.g. https://images.unsplash.com/photo-541963463532-d68292c34b19" />
            <mat-icon matSuffix class="input-icon">image</mat-icon>
          </mat-form-field>

          <div class="form-row">
            <!-- Price Input -->
            <mat-form-field appearance="outline" class="half-width">
              <mat-label>Price (INR)</mat-label>
              <input matInput type="number" formControlName="price" placeholder="0.00" min="0.01" step="0.01" />
              <span matPrefix class="price-prefix">₹</span>
              <mat-error *ngIf="bookForm.get('price')?.hasError('required')">
                Price is required
              </mat-error>
              <mat-error *ngIf="bookForm.get('price')?.hasError('min')">
                Price must be greater than 0
              </mat-error>
            </mat-form-field>

            <!-- Published Date Input -->
            <mat-form-field appearance="outline" class="half-width">
              <mat-label>Published Date</mat-label>
              <input matInput [matDatepicker]="picker" formControlName="publishedDate" placeholder="Choose a date" [max]="today" />
              <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
              <mat-datepicker #picker></mat-datepicker>
              <mat-error *ngIf="bookForm.get('publishedDate')?.hasError('required')">
                Date is required
              </mat-error>
              <mat-error *ngIf="bookForm.get('publishedDate')?.hasError('futureDate')">
                Published date cannot be in the future
              </mat-error>
            </mat-form-field>
          </div>

          <!-- Availability Checkbox -->
          <div class="checkbox-container">
            <mat-checkbox formControlName="isAvailable" color="primary">
              Mark as available for borrowing immediately
            </mat-checkbox>
          </div>
        </form>
      </mat-dialog-content>

      <mat-dialog-actions class="form-actions">
        <button mat-button (click)="close(false)" class="cancel-btn" [disabled]="isLoading">
          Cancel
        </button>
        <button mat-flat-button color="accent" (click)="save()" class="save-btn" [disabled]="bookForm.invalid || isLoading">
          <span *ngIf="!isLoading">Save Book</span>
          <mat-spinner diameter="24" color="primary" *ngIf="isLoading"></mat-spinner>
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .form-card {
      padding: 1.5rem;
      border-radius: 20px;
      color: #f8fafc;
      width: 100%;
      max-width: 480px;
      box-sizing: border-box;
    }

    .glass-panel {
      background: #1e293b !important; /* Dark Slate background */
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4) !important;
    }

    :host-context(body.light-theme) .glass-panel {
      background: #ffffff !important;
      border: 1px solid rgba(0, 0, 0, 0.06) !important;
      color: #0f172a;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1) !important;
    }

    .form-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .form-header h2 {
      margin: 0;
      font-size: 1.4rem;
      font-weight: 600;
      letter-spacing: -0.010em;
      color: #f8fafc;
    }

    :host-context(body.light-theme) .form-header h2 {
      color: #0f172a;
    }

    .close-btn {
      color: #94a3b8;
    }

    :host-context(body.light-theme) .close-btn {
      color: #64748b;
    }

    .form-content {
      padding: 0;
      margin-bottom: 1.5rem;
    }

    .book-form-fields {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      padding-top: 0.5rem;
    }

    .full-width {
      width: 100%;
    }

    .form-row {
      display: flex;
      gap: 1rem;
      width: 100%;
    }

    .half-width {
      flex: 1;
    }

    .price-prefix {
      color: #94a3b8;
      margin-right: 4px;
      font-weight: 500;
    }

    .input-icon {
      color: #64748b;
    }

    .checkbox-container {
      padding: 0.25rem 0;
    }

    :host-context(body.light-theme) ::ng-deep .mat-checkbox-label {
      color: #334155;
    }

    .form-actions {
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
    }

    .cancel-btn:hover {
      background: rgba(255, 255, 255, 0.05);
      color: #f8fafc;
    }

    :host-context(body.light-theme) .cancel-btn:hover {
      background: rgba(0, 0, 0, 0.04);
      color: #0f172a;
    }

    .save-btn {
      border-radius: 8px;
      font-weight: 600;
      padding: 0 1.5rem;
      background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%);
      color: #ffffff !important;
      box-shadow: 0 4px 12px rgba(6, 182, 212, 0.3);
      border: none;
      transition: all 0.2s ease;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 40px;
    }

    .save-btn:hover:not(:disabled) {
      box-shadow: 0 4px 16px rgba(6, 182, 212, 0.5);
      transform: translateY(-1px);
    }
  `]
})
export class AddBookComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly bookService = inject(BookService);
  private readonly notification = inject(NotificationService);
  private readonly dialogRef = inject(MatDialogRef<AddBookComponent>);

  bookForm!: FormGroup;
  isLoading = false;
  today = new Date();

  ngOnInit(): void {
    this.bookForm = this.fb.group({
      title: ['', [Validators.required]],
      author: ['', [Validators.required]],
      category: ['', [Validators.required]],
      price: [null, [Validators.required, Validators.min(0.01)]],
      publishedDate: [null, [Validators.required, futureDateValidator]],
      isAvailable: [true],
      imageUrl: ['']
    });
  }

  close(success = false): void {
    this.dialogRef.close(success);
  }

  save(): void {
    if (this.bookForm.invalid) return;

    this.isLoading = true;
    const formVal = this.bookForm.value;
    
    // Format published date as a plain ISO string (UTC format)
    const payload = {
      ...formVal,
      publishedDate: new Date(formVal.publishedDate).toISOString()
    };

    this.bookService.createBook(payload).subscribe({
      next: () => {
        this.isLoading = false;
        this.notification.showSuccess('Book created successfully!');
        this.close(true);
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
}
