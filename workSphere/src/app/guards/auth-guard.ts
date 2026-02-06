import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Auth } from '../services/auth.service';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export const authGuard: CanActivateFn = (): Observable<boolean> => {
  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.isLoggedIn()) return of(true); // token exists in memory

  // Try to refresh access token
  return auth.refreshToken().pipe(
    map(() => true), // refresh succeeded
    catchError(() => {
      router.navigate(['/login']); // refresh failed → go login
      return of(false);
    })
  );
};
