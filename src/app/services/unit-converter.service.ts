import { Injectable } from '@angular/core';
import {
  AmountUnit,
  AnyUnit,
  PhysicalQuantity,
  PressureUnit,
  TemperatureUnit,
  UnitOption,
  VolumeUnit,
} from '../models/gas-laws.model';

/** Factores de conversión hacia la unidad base de presión: atm */
const PRESSURE_TO_ATM: Record<PressureUnit, number> = {
  atm: 1,
  Pa: 1 / 101325,
  kPa: 1 / 101.325,
  mmHg: 1 / 760,
  bar: 1 / 1.01325,
  psi: 1 / 14.6959488,
};

/** Factores de conversión hacia la unidad base de volumen: L */
const VOLUME_TO_L: Record<VolumeUnit, number> = {
  L: 1,
  mL: 0.001,
  m3: 1000,
};

/** Factores de conversión hacia la unidad base de cantidad de sustancia: mol */
const AMOUNT_TO_MOL: Record<AmountUnit, number> = {
  mol: 1,
  mmol: 0.001,
};

@Injectable({
  providedIn: 'root',
})
export class UnitConverterService {
  readonly pressureUnits: readonly UnitOption<PressureUnit>[] = [
    { value: 'atm', label: 'Atmósferas (atm)', symbol: 'atm' },
    { value: 'kPa', label: 'Kilopascales (kPa)', symbol: 'kPa' },
    { value: 'Pa', label: 'Pascales (Pa)', symbol: 'Pa' },
    { value: 'mmHg', label: 'Milímetros de Hg (mmHg)', symbol: 'mmHg' },
    { value: 'bar', label: 'Bar (bar)', symbol: 'bar' },
    { value: 'psi', label: 'Libras/pulg² (psi)', symbol: 'psi' },
  ];

  readonly volumeUnits: readonly UnitOption<VolumeUnit>[] = [
    { value: 'L', label: 'Litros (L)', symbol: 'L' },
    { value: 'mL', label: 'Mililitros (mL)', symbol: 'mL' },
    { value: 'm3', label: 'Metros cúbicos (m³)', symbol: 'm³' },
  ];

  readonly temperatureUnits: readonly UnitOption<TemperatureUnit>[] = [
    { value: 'K', label: 'Kelvin (K)', symbol: 'K' },
    { value: 'C', label: 'Celsius (°C)', symbol: '°C' },
    { value: 'F', label: 'Fahrenheit (°F)', symbol: '°F' },
  ];

  readonly amountUnits: readonly UnitOption<AmountUnit>[] = [
    { value: 'mol', label: 'Moles (mol)', symbol: 'mol' },
    { value: 'mmol', label: 'Milimoles (mmol)', symbol: 'mmol' },
  ];

  toBase(value: number, unit: AnyUnit, quantity: PhysicalQuantity): number {
    switch (quantity) {
      case 'pressure':
        return value * PRESSURE_TO_ATM[unit as PressureUnit];
      case 'volume':
        return value * VOLUME_TO_L[unit as VolumeUnit];
      case 'amount':
        return value * AMOUNT_TO_MOL[unit as AmountUnit];
      case 'temperature':
        return this.toKelvin(value, unit as TemperatureUnit);
    }
  }

  fromBase(baseValue: number, targetUnit: AnyUnit, quantity: PhysicalQuantity): number {
    switch (quantity) {
      case 'pressure':
        return baseValue / PRESSURE_TO_ATM[targetUnit as PressureUnit];
      case 'volume':
        return baseValue / VOLUME_TO_L[targetUnit as VolumeUnit];
      case 'amount':
        return baseValue / AMOUNT_TO_MOL[targetUnit as AmountUnit];
      case 'temperature':
        return this.fromKelvin(baseValue, targetUnit as TemperatureUnit);
    }
  }

  toKelvin(value: number, unit: TemperatureUnit): number {
    switch (unit) {
      case 'K':
        return value;
      case 'C':
        return value + 273.15;
      case 'F':
        return ((value - 32) * 5) / 9 + 273.15;
    }
  }

  fromKelvin(kelvin: number, unit: TemperatureUnit): number {
    switch (unit) {
      case 'K':
        return kelvin;
      case 'C':
        return kelvin - 273.15;
      case 'F':
        return ((kelvin - 273.15) * 9) / 5 + 32;
    }
  }

  getSymbol(unit: AnyUnit): string {
    switch (unit) {
      case 'C':
        return '°C';
      case 'F':
        return '°F';
      case 'm3':
        return 'm³';
      default:
        return unit;
    }
  }

  getBaseUnit(quantity: PhysicalQuantity): AnyUnit {
    switch (quantity) {
      case 'pressure':
        return 'atm';
      case 'volume':
        return 'L';
      case 'temperature':
        return 'K';
      case 'amount':
        return 'mol';
    }
  }

  formatNumber(value: number, maxDecimals = 4): string {
    if (!Number.isFinite(value)) {
      return '—';
    }
    if (value === 0) {
      return '0';
    }
    const abs = Math.abs(value);
    if (abs >= 1e6 || (abs > 0 && abs < 1e-4)) {
      return value.toExponential(4).replace(/\.?0+e/, 'e');
    }
    return Number(value.toFixed(maxDecimals)).toString();
  }
}
