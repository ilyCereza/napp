import { Component, input, output } from '@angular/core';
import { LawTheoryInfo } from '../../models/gas-laws.model';

@Component({
  selector: 'app-law-theory',
  templateUrl: './law-theory.component.html',
  imports: [],
  host: { class: 'block w-full' },
})
export class LawTheoryComponent {
  readonly theory = input.required<LawTheoryInfo>();
  readonly loadExample = output<void>();

  onLoadExample(): void {
    this.loadExample.emit();
  }
}
