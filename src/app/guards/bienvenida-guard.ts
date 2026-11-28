import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const BIENVENIDA_STORAGE_KEY = 'bienvenida_vista';

/**
 * Guard para /home (pantalla de bienvenida):
 * - Si es la primera vez (o viene con ?replay=true), muestra la bienvenida.
 * - Si el usuario ya la completó anteriormente, redirige directo a /inicio.
 */
export const bienvenidaGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const forzarVista = route.queryParamMap.get('replay') === 'true';
  const yaLaVio = localStorage.getItem(BIENVENIDA_STORAGE_KEY) === 'true';

  if (yaLaVio && !forzarVista) {
    return router.createUrlTree(['/inicio']);
  }

  return true;
};

/**
 * Guard para las rutas principales (/inicio y módulos de leyes):
 * - Si el usuario abre la app por primera vez (sin haber visto la bienvenida),
 *   lo redirige automáticamente a /home sin importar la URL inicial.
 */
export const requiereBienvenidaGuard: CanActivateFn = () => {
  const router = inject(Router);
  const yaLaVio = localStorage.getItem(BIENVENIDA_STORAGE_KEY) === 'true';

  if (!yaLaVio) {
    return router.createUrlTree(['/home']);
  }

  return true;
};
