import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const notification = inject(NotificationService);

  const expectedRoles = route.data['roles'] as Array<string>;
  const userRole = authService.getUserRole();

  if (authService.isAuthenticated() && userRole && expectedRoles.map(r => r.toLowerCase()).includes(userRole.toLowerCase())) {
    return true;
  }

  // Display a modern toast alert for insufficient permissions
  notification.showError('Access Denied: You do not have permissions to access this feature.');
  
  // Send unauthorized user back to the books catalog
  router.navigate(['/books']);
  return false;
};
