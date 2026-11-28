import type { Routes } from '@angular/router';
import { bienvenidaGuard, requiereBienvenidaGuard } from './guards/bienvenida-guard';

export const routes: Routes = [
  {
    path: 'home',
    canActivate: [bienvenidaGuard],
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'inicio',
    canActivate: [requiereBienvenidaGuard],
    loadComponent: () => import('./paginas/inicio/inicio.component').then((m) => m.InicioComponent),
  },
  {
    path: 'inicio-boyle',
    canActivate: [requiereBienvenidaGuard],
    loadComponent: () =>
      import('./paginas/leyes/boyle/inicio-boyle/inicio-boyle.component').then(
        (m) => m.InicioBoyleComponent
      ),
  },
  {
    path: 'inicio-charles',
    canActivate: [requiereBienvenidaGuard],
    loadComponent: () =>
      import('./paginas/leyes/charles/inicio-charles/inicio-charles.component').then(
        (m) => m.InicioCharlesComponent
      ),
  },
  {
    path: 'inicio-combinada',
    canActivate: [requiereBienvenidaGuard],
    loadComponent: () =>
      import('./paginas/leyes/combinada/inicio-combinada/inicio-combinada.component').then(
        (m) => m.InicioCombinadaComponent
      ),
  },
  {
    path: 'inicio-gay',
    canActivate: [requiereBienvenidaGuard],
    loadComponent: () =>
      import('./paginas/leyes/gay/inicio-gay/inicio-gay.component').then(
        (m) => m.InicioGayComponent
      ),
  },
  {
    path: 'inicio-ideales',
    canActivate: [requiereBienvenidaGuard],
    loadComponent: () =>
      import('./paginas/leyes/ideales/inicio-ideales/inicio-ideales.component').then(
        (m) => m.InicioIdealesComponent
      ),
  },
  {
    path: 'inicio-van',
    canActivate: [requiereBienvenidaGuard],
    loadComponent: () =>
      import('./paginas/leyes/van/inicio-van/inicio-van.component').then(
        (m) => m.InicioVanComponent
      ),
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];
