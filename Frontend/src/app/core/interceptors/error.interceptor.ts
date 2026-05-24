import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const notificationService = inject(NotificationService);

  return next(req).pipe(
    catchError((err) => {
      // 401: Unauthorized (token expired or invalid) -> auto logout
      if (err.status === 401) {
        authService.logout();
        notificationService.showError('Your session has expired. Please log in again.');
      } 
      // 403: Forbidden (lack of permissions)
      else if (err.status === 403) {
        notificationService.showError('Access denied: You do not have permission to perform this action.');
      } 
      // 400 or other errors
      else {
        let errorMessage = 'An unexpected server error occurred. Please try again.';
        
        if (err.error) {
          if (typeof err.error === 'string') {
            errorMessage = err.error;
          } else if (err.error.message) {
            errorMessage = err.error.message;
          } else if (err.error.errors) {
            // Extracts model state validation errors from ASP.NET
            const validationErrors = [];
            for (const key in err.error.errors) {
              if (err.error.errors[key]) {
                validationErrors.push(...err.error.errors[key]);
              }
            }
            errorMessage = validationErrors.join(' | ');
          } else if (err.error.Message) {
            errorMessage = err.error.Message;
          }
        }
        
        notificationService.showError(errorMessage);
      }
      
      return throwError(() => err);
    })
  );
};
