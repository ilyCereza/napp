import { Component, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { IonApp, IonRouterOutlet } from '@ionic/angular';
import { filter } from 'rxjs';
import { MenuComponent } from './componentes/menu/menu.component';
import { SplashScreenComponent } from './componentes/splash-screen/splash-screen.component';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet, MenuComponent, SplashScreenComponent],
})
export class AppComponent {
  private readonly router = inject(Router);

  rutaActual = signal(this.router.url);
  mostrarSplash = signal(true);

  // Evalúa automáticamente si la ruta actual está en la lista de excluidas (ignorando query params)
  esRutaOculta = computed(() => {
    const rutasOcultas = ['', '/', '/home'];
    const rutaBase = this.rutaActual().split('?')[0];
    return rutasOcultas.includes(rutaBase);
  });

  constructor() {
    this.router.events
      .pipe(filter((evento): evento is NavigationEnd => evento instanceof NavigationEnd))
      .subscribe((evento) => {
        // urlAfterRedirects obtiene la ruta final real después de cualquier redirectTo
        this.rutaActual.set(evento.urlAfterRedirects);
      });
  }

  onSplashFinished(): void {
    this.mostrarSplash.set(false);
  }
}
