import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalculationStepsComponent } from '../../../../componentes/calculation-steps/calculation-steps.component';
import { ErrorAlertComponent } from '../../../../componentes/error-alert/error-alert.component';
import { GasSimulatorComponent } from '../../../../componentes/gas-simulator/gas-simulator.component';
import { LawExampleComponent } from '../../../../componentes/law-example/law-example.component';
import { LawTheoryComponent } from '../../../../componentes/law-theory/law-theory.component';
import { ScrollIndicatorComponent } from '../../../../componentes/scroll-indicator/scroll-indicator.component';
import {
  CalculationResult,
  CharlesUnknown,
  TemperatureUnit,
  VolumeUnit,
} from '../../../../models/gas-laws.model';
import { GasLawsService } from '../../../../services/gas-laws.service';
import { UnitConverterService } from '../../../../services/unit-converter.service';
import { focusFieldById } from '../../../../utils/focus-field.util';

@Component({
  selector: 'app-inicio-charles',
  templateUrl: './inicio-charles.component.html',
  styleUrls: ['./inicio-charles.component.scss'],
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
export class InicioCharlesComponent {
  private readonly gasLaws = inject(GasLawsService);
  readonly converter = inject(UnitConverterService);
  readonly theory = this.gasLaws.getLawInfo('charles');

  private readonly fieldInputIds: Record<CharlesUnknown, string> = {
    V1: 'charles-v1',
    T1: 'charles-t1',
    V2: 'charles-v2',
    T2: 'charles-t2',
  };

  readonly unknownOptions: readonly { key: CharlesUnknown; label: string }[] = [
    { key: 'V1', label: 'V₁' },
    { key: 'T1', label: 'T₁' },
    { key: 'V2', label: 'V₂' },
    { key: 'T2', label: 'T₂' },
  ];

  unknown = signal<CharlesUnknown>('V2');

  v1Value: number | null = null;
  v1Unit: VolumeUnit = 'L';
  t1Value: number | null = null;
  t1Unit: TemperatureUnit = 'C';
  v2Value: number | null = null;
  v2Unit: VolumeUnit = 'L';
  t2Value: number | null = null;
  t2Unit: TemperatureUnit = 'C';

  result = signal<CalculationResult | null>(null);
  errorMessage = signal<string | null>(null);
  invalidField = signal<string | null>(null);
  invalidFields = signal<string[]>([]);

  isFieldInvalid(field: CharlesUnknown): boolean {
    return this.invalidFields().includes(field);
  }

  get state1Missing(): number {
    let missing = 0;
    if (this.unknown() !== 'V1' && this.v1Value === null) missing++;
    if (this.unknown() !== 'T1' && this.t1Value === null) missing++;
    return missing;
  }

  get state2Missing(): number {
    let missing = 0;
    if (this.unknown() !== 'V2' && this.v2Value === null) missing++;
    if (this.unknown() !== 'T2' && this.t2Value === null) missing++;
    return missing;
  }

  selectUnknown(key: CharlesUnknown): void {
    this.unknown.set(key);
    this.result.set(null);
    this.errorMessage.set(null);
    this.invalidField.set(null);
    this.invalidFields.set([]);
  }

  onFieldInput(field: CharlesUnknown): void {
    if (this.invalidFields().includes(field)) {
      this.invalidFields.update((list) => list.filter((f) => f !== field));
    }
    if (this.invalidField() === field) {
      this.invalidField.set(this.invalidFields()[0] ?? null);
    }
  }

  calculate(): void {
    const res = this.gasLaws.solveCharles(this.unknown(), {
      V1: { value: this.v1Value, unit: this.v1Unit },
      T1: { value: this.t1Value, unit: this.t1Unit },
      V2: { value: this.v2Value, unit: this.v2Unit },
      T2: { value: this.t2Value, unit: this.t2Unit },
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
    const field = this.invalidField() as CharlesUnknown | null;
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
    this.unknown.set('V2');
    this.v1Value = 2.5;
    this.v1Unit = 'L';
    this.t1Value = 20;
    this.t1Unit = 'C';
    this.v2Value = null;
    this.v2Unit = 'L';
    this.t2Value = 80;
    this.t2Unit = 'C';
    this.invalidField.set(null);
    this.invalidFields.set([]);
    this.calculate();
  }

  clear(): void {
    this.v1Value = null;
    this.t1Value = null;
    this.v2Value = null;
    this.t2Value = null;
    this.result.set(null);
    this.errorMessage.set(null);
    this.invalidField.set(null);
    this.invalidFields.set([]);
  }
}
