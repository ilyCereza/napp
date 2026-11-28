import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LAWS_CATALOG } from '../../services/gas-laws.service';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.scss'],
  imports: [RouterLink],
})
export class InicioComponent {
  readonly idealLaws = LAWS_CATALOG.filter((law) => law.id !== 'van');
  readonly realLaws = LAWS_CATALOG.filter((law) => law.id === 'van');
}
