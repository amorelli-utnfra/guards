import { CanMatchFn } from '@angular/router';
import { Auth } from '../servicios/auth';
import { inject } from '@angular/core';

export const roleAdminGuard: CanMatchFn = (route, segments) => {
    const authService = inject(Auth);

  if (authService.isLoggedIn() && authService.getUserRole() === 'admin') {
    return true;
  }
  return false;
};
