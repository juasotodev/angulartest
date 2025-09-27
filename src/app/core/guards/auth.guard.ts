import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../service/auth.service';

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuth.value == false) {
    alert('You must be logged in to access this page.');
    router.navigate(['/login']);
    return false;
  }
  return true;
};
