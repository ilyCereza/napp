import { Component, computed, inject, signal } from '@angular/core';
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
  PressureUnit,
  TemperatureUnit,
  VanDerWaalsGas,
  VanDerWaalsUnknown,
  VolumeUnit,
} from '../../../../models/gas-laws.model';
import { GasLawsService, VAN_DER_WAALS_GASES } from '../../../../services/gas-laws.service';
import { UnitConverterService } from '../../../../services/unit-converter.service';
import { focusFieldById } from '../../../../utils/focus-field.util';

type VanFieldKey = VanDerWaalsUnknown | 'a' | 'b';

@Component({
  selector: 'app-inicio-van',
  templateUrl: './inicio-van.component.html',
  styleUrls: ['./inicio-van.component.scss'],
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
export class InicioVanComponent {
  private readonly gasLaws = inject(GasLawsService);
  readonly converter = inject(UnitConverterService);
  readonly theory = this.gasLaws.getLawInfo('van');
  readonly gasesCatalog: readonly VanDerWaalsGas[] = VAN_DER_WAALS_GASES;

  private readonly fieldInputIds: Record<VanFieldKey, string> = {
    a: 'vdw-a',
    b: 'vdw-b',
    P: 'vdw-p',
    V: 'vdw-v',
    n: 'vdw-n',
    T: 'vdw-t',
  };

  readonly unknownOptions: readonly { key: VanDerWaalsUnknown; label: string; hint?: string }[] = [
    { key: 'P', label: 'P' },
    { key: 'V', label: 'V', hint: 'Newton-Raphson' },
    { key: 'n', label: 'n', hint: 'Newton-Raphson' },
    { key: 'T', label: 'T' },
  ];

  unknown = signal<VanDerWaalsUnknown>('V');
  selectedGasId = signal<string>('CO2');

  readonly selectedGasInfo = computed<VanDerWaalsGas | undefined>(() =>
    this.gasesCatalog.find((g) => g.id === this.selectedGasId())
  );

  constantA: number | null = VAN_DER_WAALS_GASES[0].a;
  constantB: number | null = VAN_DER_WAALS_GASES[0].b;

  pValue: number | null = null;
  pUnit: PressureUnit = 'atm';
  vValue: number | null = null;
  vUnit: VolumeUnit = 'L';
  nValue: number | null = null;
  nUnit: AmountUnit = 'mol';
  tValue: number | null = null;
  tUnit: TemperatureUnit = 'K';

  result = signal<CalculationResult | null>(null);
  errorMessage = signal<string | null>(null);
  invalidField = signal<string | null>(null);
  invalidFields = signal<string[]>([]);

  isFieldInvalid(field: VanFieldKey): boolean {
    return this.invalidFields().includes(field);
  }

  get constantsMissing(): number {
    let missing = 0;
    if (this.constantA === null) missing++;
    if (this.constantB === null) missing++;
    return missing;
  }

  get missingFieldsCount(): number {
    let missing = 0;
    if (this.unknown() !== 'P' && this.pValue === null) missing++;
    if (this.unknown() !== 'V' && this.vValue === null) missing++;
    if (this.unknown() !== 'n' && this.nValue === null) missing++;
    if (this.unknown() !== 'T' && this.tValue === null) missing++;
    return missing;
  }

  selectUnknown(key: VanDerWaalsUnknown): void {
    this.unknown.set(key);
    this.result.set(null);
    this.errorMessage.set(null);
    this.invalidField.set(null);
    this.invalidFields.set([]);
  }

  onFieldInput(field: VanFieldKey): void {
    if (this.invalidFields().includes(field)) {
      this.invalidFields.update((list) => list.filter((f) => f !== field));
    }
    if (this.invalidField() === field) {
      this.invalidField.set(this.invalidFields()[0] ?? null);
    }
  }

  onGasPresetChange(gasId: string): void {
    this.selectedGasId.set(gasId);
    if (gasId !== 'custom') {
      const found = this.gasesCatalog.find((g) => g.id === gasId);
      if (found) {
        this.constantA = found.a;
        this.constantB = found.b;
        this.onFieldInput('a');
        this.onFieldInput('b');
      }
    }
    if (this.result()?.ok) {
      this.calculate();
    }
  }

  onManualConstantChange(field: 'a' | 'b'): void {
    if (this.selectedGasId() !== 'custom') {
      this.selectedGasId.set('custom');
    }
    this.onFieldInput(field);
  }

  calculate(): void {
    const gas = this.selectedGasInfo();
    const gasLabel = gas ? `${gas.name} (${gas.formula})` : 'Gas personalizado';

    const res = this.gasLaws.solveVanDerWaals(this.unknown(), {
      P: { value: this.pValue, unit: this.pUnit },
      V: { value: this.vValue, unit: this.vUnit },
      n: { value: this.nValue, unit: this.nUnit },
      T: { value: this.tValue, unit: this.tUnit },
      a: this.constantA,
      b: this.constantB,
      gasLabel,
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
    const field = this.invalidField() as VanFieldKey | null;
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
    this.onGasPresetChange('CO2');
    this.unknown.set('V');
    this.pValue = 15;
    this.pUnit = 'atm';
    this.vValue = null;
    this.vUnit = 'L';
    this.nValue = 3.0;
    this.nUnit = 'mol';
    this.tValue = 300;
    this.tUnit = 'K';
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
