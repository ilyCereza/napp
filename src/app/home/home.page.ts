import { Component, inject } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [],
})
export class HomePage {
  private readonly navCtrl = inject(NavController);

  paginas = [true, false, false, false, false];
  indice = 1;
  margen = 'mt-[0vh]';

  mostrarPagina(mostrar: number): void {
    const paginaValida = Math.min(this.paginas.length, Math.max(1, mostrar));
    this.indice = paginaValida;

    for (let i = 0; i < this.paginas.length; i++) {
      this.paginas[i] = false;
    }
    this.paginas[paginaValida - 1] = true;

    switch (paginaValida) {
      case 1:
        this.margen = 'mt-[0vh]';
        break;
      case 2:
        this.margen = 'mt-[-100vh]';
        break;
      case 3:
        this.margen = 'mt-[-200vh]';
        break;
      case 4:
        this.margen = 'mt-[-300vh]';
        break;
      case 5:
        this.margen = 'mt-[-400vh]';
        break;
    }
  }

  avanzar(): void {
    if (this.indice < this.paginas.length) {
      this.mostrarPagina(this.indice + 1);
    }
  }

  retroceder(): void {
    if (this.indice > 1) {
      this.mostrarPagina(this.indice - 1);
    }
  }

  finalizarBienvenida(): void {
    localStorage.setItem('bienvenida_vista', 'true');
    void this.navCtrl.navigateRoot('/inicio');
  }
}
