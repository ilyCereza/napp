import { Component, input } from '@angular/core';
import { CalculationResult } from '../../models/gas-laws.model';

@Component({
  selector: 'app-calculation-steps',
  templateUrl: './calculation-steps.component.html',
  imports: [],
  host: { class: 'block w-full' },
})
export class CalculationStepsComponent {
  readonly result = input.required<CalculationResult>();
}
