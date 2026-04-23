import { CanMatchFn } from '@angular/router';
import { Auth } from '../servicios/auth';
import { inject } from '@angular/core';

export const roleGuard: CanMatchFn = (route, segments) => {

  const expectedRole = route.data!['expectedRole'];

  const authService = inject(Auth);
  return authService.isLoggedIn() && authService.getUserRole() === expectedRole;
};
