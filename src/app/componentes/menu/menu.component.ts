import { Component, OnInit } from '@angular/core';
import { inject, signal, computed } from '@angular/core';
import { Router, NavigationEnd, RouterLink } from '@angular/router';
import { IonRouterOutlet } from '@ionic/angular';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  imports: [IonRouterOutlet, RouterLink],
})
export class MenuComponent implements OnInit {
  private router = inject(Router);
  
  
  constructor() {}

  ngOnInit() {}

  menuVisible: boolean = false;

}
