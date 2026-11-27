import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const bienvenidaGuard: CanActivateFn = () => {
  const router = inject(Router);
  const yaLaVio = localStorage.getItem('bienvenida_vista') === 'true';

  if (yaLaVio) {
    // Redirige directamente a 'inicio' sin cargar el componente de bienvenida
    return router.createUrlTree(['/inicio']);
  }

  // Permite mostrar la bienvenida si es la primera vez
  return true;
};