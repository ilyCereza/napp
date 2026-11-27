import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular';
import { MenuComponent } from './componentes/menu/menu.component';

import { inject, signal, computed } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet, MenuComponent],
})
export class AppComponent {

  private router = inject(Router);

  rutaActual = signal('');

  // Evalúa automáticamente si la ruta actual está en la lista de excluidas
  esRutaOculta = computed(() => {
    const rutasOcultas = ['/home'];
    return rutasOcultas.includes(this.rutaActual());
  });

  constructor() {
    this.router.events
      .pipe(filter((evento): evento is NavigationEnd => evento instanceof NavigationEnd))
      .subscribe((evento) => {
        // urlAfterRedirects obtiene la ruta final real después de cualquier redirectTo
        this.rutaActual.set(evento.urlAfterRedirects);
      });
  }

}
