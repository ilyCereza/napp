import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.scss'],
  imports: [RouterLink],
})
export class InicioComponent implements OnInit {
  constructor() {}

  ngOnInit() {}
}
