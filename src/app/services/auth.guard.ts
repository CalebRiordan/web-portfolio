import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { AuthService } from '@app/services/auth.service';
import { SnackbarService, SnackbarType } from '@app/services/snackbar.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const sbService = inject(SnackbarService);

  return authService.checkAuthStatus().pipe(
    map((isLoggedIn) => {
      if (isLoggedIn) {
        return true;
      }

      sbService.snackbar('Please log in before accessing the dashboard');
      return router.createUrlTree(['/admin/login']);
    }),
    catchError(() => {
      sbService.snackbar(
        'Unable to verify your session. Please try again.',
        3000,
        SnackbarType.ERROR
      );
      return of(router.createUrlTree(['/admin/login']));
    })
  );
};