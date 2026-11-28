import { TestBed } from '@angular/core/testing';
import { UnitConverterService } from './unit-converter.service';

describe('UnitConverterService', () => {
  let service: UnitConverterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UnitConverterService);
  });

  it('converts pressure units accurately to and from atm', () => {
    expect(service.toBase(101325, 'Pa', 'pressure')).toBeCloseTo(1, 6);
    expect(service.toBase(101.325, 'kPa', 'pressure')).toBeCloseTo(1, 6);
    expect(service.toBase(760, 'mmHg', 'pressure')).toBeCloseTo(1, 6);
    expect(service.toBase(1.01325, 'bar', 'pressure')).toBeCloseTo(1, 6);

    expect(service.fromBase(2, 'mmHg', 'pressure')).toBeCloseTo(1520, 4);
    expect(service.fromBase(1, 'kPa', 'pressure')).toBeCloseTo(101.325, 4);
  });

  it('converts volume and amount units accurately', () => {
    expect(service.toBase(500, 'mL', 'volume')).toBeCloseTo(0.5, 6);
    expect(service.toBase(2, 'm3', 'volume')).toBeCloseTo(2000, 6);
    expect(service.fromBase(1.5, 'mL', 'volume')).toBeCloseTo(1500, 6);

    expect(service.toBase(250, 'mmol', 'amount')).toBeCloseTo(0.25, 6);
    expect(service.fromBase(2, 'mmol', 'amount')).toBeCloseTo(2000, 6);
  });

  it('converts temperatures accurately between K, C, and F', () => {
    expect(service.toKelvin(0, 'C')).toBeCloseTo(273.15, 6);
    expect(service.toKelvin(100, 'C')).toBeCloseTo(373.15, 6);
    expect(service.toKelvin(32, 'F')).toBeCloseTo(273.15, 6);
    expect(service.toKelvin(212, 'F')).toBeCloseTo(373.15, 6);

    expect(service.fromKelvin(298.15, 'C')).toBeCloseTo(25, 6);
    expect(service.fromKelvin(273.15, 'F')).toBeCloseTo(32, 6);
  });
});
