import { Component, input, output } from '@angular/core';
import { LawTheoryInfo } from '../../models/gas-laws.model';

@Component({
  selector: 'app-law-example',
  templateUrl: './law-example.component.html',
  imports: [],
  host: { class: 'block w-full' },
})
export class LawExampleComponent {
  readonly theory = input.required<LawTheoryInfo>();
  readonly loadExample = output<void>();

  onLoadExample(): void {
    this.loadExample.emit();
  }
}
