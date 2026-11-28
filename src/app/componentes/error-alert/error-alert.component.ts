import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-error-alert',
  templateUrl: './error-alert.component.html',
  host: { class: 'block' },
})
export class ErrorAlertComponent {
  readonly message = input<string | null>(null);
  readonly title = input<string>('Revisa los datos ingresados');
  readonly buttonLabel = input<string>('Entendido');
  readonly dismiss = output<void>();

  onClose(): void {
    this.dismiss.emit();
  }
}
