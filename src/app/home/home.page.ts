import { Component, inject } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular';
import { Router, RouterLink } from '@angular/router';
import { NavController } from '@ionic/angular';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonButton, IonHeader, IonToolbar, IonTitle, IonContent, RouterLink],
})
export class HomePage {
  private navCtrl = inject(NavController);

  constructor() {}

  paginas = [
    true,
    false,
    false,
    false,
    false,
  ]

  indice = 1;

  margen = " ";

  mostrarPagina(mostrar: number): void{

    for(let i = 0; i < this.paginas.length; i++){
      this.paginas[i] = false;
    }

    this.paginas[mostrar - 1] = true;

    switch(mostrar){
      case 1:
        this.margen = "mt-[0vh]";
        break;

      case 2:
        this.margen = "mt-[-100vh]";
        break;        

      case 3:
        this.margen = "mt-[-200vh]";
        break;        

      case 4:
        this.margen = "mt-[-300vh]";
        break;        

      case 5:
        this.margen = "mt-[-400vh]";
        break;        
    }
  } 

  avanzar(): void{
    this.indice++;

    this.mostrarPagina(this.indice);
  }

  retroceder(): void{
    this.indice--;
    this.mostrarPagina(this.indice);
  }

  finalizarBienvenida(): void{
    localStorage.setItem("bienvenida_vista", 'true');

    this.navCtrl.navigateRoot('/inicio');
  }

}
