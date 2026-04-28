import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AccesoService } from '../Services/acceso.service';
import { catchError, map, of, tap } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  //debugger;
  const token = localStorage.getItem('token') || '';
  const router = inject(Router);

  const accesoService = inject(AccesoService);
  if (!token) {
    router.navigate(['']);
    return false;
  }
  //return true; // Si hay token, se dirige al interceptor 
  // Validar el token con el backend antes de permitir el acceso
  return accesoService.validarToken(token).pipe(
    map(data => {
      if (data.success) {
        return true;
      } else {
        localStorage.removeItem('token');
        return router.createUrlTree(['']);
      }
    }),
    catchError(() => {
      localStorage.removeItem('token');
      return of(router.createUrlTree(['']));
    })
  );
};
