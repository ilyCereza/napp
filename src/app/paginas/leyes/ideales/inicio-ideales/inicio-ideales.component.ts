import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalculationStepsComponent } from '../../../../componentes/calculation-steps/calculation-steps.component';
import { ErrorAlertComponent } from '../../../../componentes/error-alert/error-alert.component';
import { GasSimulatorComponent } from '../../../../componentes/gas-simulator/gas-simulator.component';
import { LawExampleComponent } from '../../../../componentes/law-example/law-example.component';
import { LawTheoryComponent } from '../../../../componentes/law-theory/law-theory.component';
import { ScrollIndicatorComponent } from '../../../../componentes/scroll-indicator/scroll-indicator.component';
import {
  AmountUnit,
  CalculationResult,
  IdealGasUnknown,
  PressureUnit,
  TemperatureUnit,
  VolumeUnit,
} from '../../../../models/gas-laws.model';
import { GAS_CONSTANT_R, GasLawsService } from '../../../../services/gas-laws.service';
import { UnitConverterService } from '../../../../services/unit-converter.service';
import { focusFieldById } from '../../../../utils/focus-field.util';

@Component({
  selector: 'app-inicio-ideales',
  templateUrl: './inicio-ideales.component.html',
  styleUrls: ['./inicio-ideales.component.scss'],
  imports: [
    FormsModule,
    LawTheoryComponent,
    LawExampleComponent,
    CalculationStepsComponent,
    GasSimulatorComponent,
    ScrollIndicatorComponent,
    ErrorAlertComponent,
  ],
})
export class InicioIdealesComponent {
  private readonly gasLaws = inject(GasLawsService);
  readonly converter = inject(UnitConverterService);
  readonly theory = this.gasLaws.getLawInfo('ideales');
  readonly gasConstant = GAS_CONSTANT_R;

  private readonly fieldInputIds: Record<IdealGasUnknown, string> = {
    P: 'ideal-p',
    V: 'ideal-v',
    n: 'ideal-n',
    T: 'ideal-t',
  };

  readonly unknownOptions: readonly { key: IdealGasUnknown; label: string }[] = [
    { key: 'P', label: 'P' },
    { key: 'V', label: 'V' },
    { key: 'n', label: 'n' },
    { key: 'T', label: 'T' },
  ];

  unknown = signal<IdealGasUnknown>('P');

  pValue: number | null = null;
  pUnit: PressureUnit = 'atm';
  vValue: number | null = null;
  vUnit: VolumeUnit = 'L';
  nValue: number | null = null;
  nUnit: AmountUnit = 'mol';
  tValue: number | null = null;
  tUnit: TemperatureUnit = 'C';

  result = signal<CalculationResult | null>(null);
  errorMessage = signal<string | null>(null);
  invalidField = signal<string | null>(null);
  invalidFields = signal<string[]>([]);

  isFieldInvalid(field: IdealGasUnknown): boolean {
    return this.invalidFields().includes(field);
  }

  get missingFieldsCount(): number {
    let missing = 0;
    if (this.unknown() !== 'P' && this.pValue === null) missing++;
    if (this.unknown() !== 'V' && this.vValue === null) missing++;
    if (this.unknown() !== 'n' && this.nValue === null) missing++;
    if (this.unknown() !== 'T' && this.tValue === null) missing++;
    return missing;
  }

  selectUnknown(key: IdealGasUnknown): void {
    this.unknown.set(key);
    this.result.set(null);
    this.errorMessage.set(null);
    this.invalidField.set(null);
    this.invalidFields.set([]);
  }

  onFieldInput(field: IdealGasUnknown): void {
    if (this.invalidFields().includes(field)) {
      this.invalidFields.update((list) => list.filter((f) => f !== field));
    }
    if (this.invalidField() === field) {
      this.invalidField.set(this.invalidFields()[0] ?? null);
    }
  }

  calculate(): void {
    const res = this.gasLaws.solveIdealGas(this.unknown(), {
      P: { value: this.pValue, unit: this.pUnit },
      V: { value: this.vValue, unit: this.vUnit },
      n: { value: this.nValue, unit: this.nUnit },
      T: { value: this.tValue, unit: this.tUnit },
    });
    if (!res.ok) {
      this.result.set(null);
      const fields = res.errorFields ?? (res.errorField ? [res.errorField] : []);
      this.invalidFields.set(fields);
      this.invalidField.set(res.errorField ?? fields[0] ?? null);
      this.errorMessage.set(res.error ?? 'Revisa que todos los datos sean válidos.');
      return;
    }
    this.errorMessage.set(null);
    this.invalidField.set(null);
    this.invalidFields.set([]);
    this.result.set(res);
  }

  dismissError(scrollContainer?: HTMLElement | null): void {
    this.errorMessage.set(null);
    const field = this.invalidField() as IdealGasUnknown | null;
    if (field && this.fieldInputIds[field]) {
      focusFieldById(this.fieldInputIds[field], scrollContainer);
    }
  }

  onUnitChange(): void {
    if (this.result()?.ok) {
      this.calculate();
    }
  }

  loadExample(): void {
    this.unknown.set('P');
    this.pValue = null;
    this.pUnit = 'atm';
    this.vValue = 12;
    this.vUnit = 'L';
    this.nValue = 2.5;
    this.nUnit = 'mol';
    this.tValue = 30;
    this.tUnit = 'C';
    this.invalidField.set(null);
    this.invalidFields.set([]);
    this.calculate();
  }

  clear(): void {
    this.pValue = null;
    this.vValue = null;
    this.nValue = null;
    this.tValue = null;
    this.result.set(null);
    this.errorMessage.set(null);
    this.invalidField.set(null);
    this.invalidFields.set([]);
  }
}
