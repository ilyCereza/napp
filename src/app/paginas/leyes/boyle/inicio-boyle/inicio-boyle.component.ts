import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalculationStepsComponent } from '../../../../componentes/calculation-steps/calculation-steps.component';
import { ErrorAlertComponent } from '../../../../componentes/error-alert/error-alert.component';
import { GasSimulatorComponent } from '../../../../componentes/gas-simulator/gas-simulator.component';
import { LawExampleComponent } from '../../../../componentes/law-example/law-example.component';
import { LawTheoryComponent } from '../../../../componentes/law-theory/law-theory.component';
import { ScrollIndicatorComponent } from '../../../../componentes/scroll-indicator/scroll-indicator.component';
import {
  BoyleUnknown,
  CalculationResult,
  PressureUnit,
  VolumeUnit,
} from '../../../../models/gas-laws.model';
import { GasLawsService } from '../../../../services/gas-laws.service';
import { UnitConverterService } from '../../../../services/unit-converter.service';
import { focusFieldById } from '../../../../utils/focus-field.util';

@Component({
  selector: 'app-inicio-boyle',
  templateUrl: './inicio-boyle.component.html',
  styleUrls: ['./inicio-boyle.component.scss'],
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
export class InicioBoyleComponent {
  private readonly gasLaws = inject(GasLawsService);
  readonly converter = inject(UnitConverterService);
  readonly theory = this.gasLaws.getLawInfo('boyle');

  private readonly fieldInputIds: Record<BoyleUnknown, string> = {
    P1: 'boyle-p1',
    V1: 'boyle-v1',
    P2: 'boyle-p2',
    V2: 'boyle-v2',
  };

  readonly unknownOptions: readonly { key: BoyleUnknown; label: string }[] = [
    { key: 'P1', label: 'P₁' },
    { key: 'V1', label: 'V₁' },
    { key: 'P2', label: 'P₂' },
    { key: 'V2', label: 'V₂' },
  ];

  unknown = signal<BoyleUnknown>('P2');

  p1Value: number | null = null;
  p1Unit: PressureUnit = 'atm';
  v1Value: number | null = null;
  v1Unit: VolumeUnit = 'L';
  p2Value: number | null = null;
  p2Unit: PressureUnit = 'atm';
  v2Value: number | null = null;
  v2Unit: VolumeUnit = 'L';

  result = signal<CalculationResult | null>(null);
  errorMessage = signal<string | null>(null);
  invalidField = signal<string | null>(null);
  invalidFields = signal<string[]>([]);

  isFieldInvalid(field: BoyleUnknown): boolean {
    return this.invalidFields().includes(field);
  }

  get state1Missing(): number {
    let missing = 0;
    if (this.unknown() !== 'P1' && this.p1Value === null) missing++;
    if (this.unknown() !== 'V1' && this.v1Value === null) missing++;
    return missing;
  }

  get state2Missing(): number {
    let missing = 0;
    if (this.unknown() !== 'P2' && this.p2Value === null) missing++;
    if (this.unknown() !== 'V2' && this.v2Value === null) missing++;
    return missing;
  }

  selectUnknown(key: BoyleUnknown): void {
    this.unknown.set(key);
    this.result.set(null);
    this.errorMessage.set(null);
    this.invalidField.set(null);
    this.invalidFields.set([]);
  }

  onFieldInput(field: BoyleUnknown): void {
    if (this.invalidFields().includes(field)) {
      this.invalidFields.update((list) => list.filter((f) => f !== field));
    }
    if (this.invalidField() === field) {
      this.invalidField.set(this.invalidFields()[0] ?? null);
    }
  }

  calculate(): void {
    const res = this.gasLaws.solveBoyle(this.unknown(), {
      P1: { value: this.p1Value, unit: this.p1Unit },
      V1: { value: this.v1Value, unit: this.v1Unit },
      P2: { value: this.p2Value, unit: this.p2Unit },
      V2: { value: this.v2Value, unit: this.v2Unit },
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
    const field = this.invalidField() as BoyleUnknown | null;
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
    this.unknown.set('P2');
    this.p1Value = 1.5;
    this.p1Unit = 'atm';
    this.v1Value = 4.0;
    this.v1Unit = 'L';
    this.p2Value = null;
    this.p2Unit = 'atm';
    this.v2Value = 1.2;
    this.v2Unit = 'L';
    this.invalidField.set(null);
    this.invalidFields.set([]);
    this.calculate();
  }

  clear(): void {
    this.p1Value = null;
    this.v1Value = null;
    this.p2Value = null;
    this.v2Value = null;
    this.result.set(null);
    this.errorMessage.set(null);
    this.invalidField.set(null);
    this.invalidFields.set([]);
  }
}
