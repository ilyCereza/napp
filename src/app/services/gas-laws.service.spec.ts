import { TestBed } from '@angular/core/testing';
import { GAS_CONSTANT_R, GasLawsService, VAN_DER_WAALS_GASES } from './gas-laws.service';

describe('GasLawsService', () => {
  let service: GasLawsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GasLawsService);
  });

  it('solves Boyle law with unit conversions', () => {
    // P1 = 760 mmHg (1 atm), V1 = 4000 mL (4 L), V2 = 2 L => P2 = 2 atm = 202.65 kPa
    const res = service.solveBoyle('P2', {
      P1: { value: 760, unit: 'mmHg' },
      V1: { value: 4000, unit: 'mL' },
      P2: { value: null, unit: 'kPa' },
      V2: { value: 2, unit: 'L' },
    });
    expect(res.ok).toBe(true);
    expect(res.resultBaseValue).toBeCloseTo(2, 5);
    expect(res.resultValue).toBeCloseTo(202.65, 3);
    expect(res.steps?.convertedData.length).toBe(3);
  });

  it('solves Charles law and rejects absolute zero or below', () => {
    const okRes = service.solveCharles('V2', {
      V1: { value: 2.5, unit: 'L' },
      T1: { value: 20, unit: 'C' },
      V2: { value: null, unit: 'L' },
      T2: { value: 80, unit: 'C' },
    });
    expect(okRes.ok).toBe(true);
    expect(okRes.resultValue).toBeCloseTo((2.5 * 353.15) / 293.15, 5);

    const errRes = service.solveCharles('V2', {
      V1: { value: 2.5, unit: 'L' },
      T1: { value: -273.15, unit: 'C' },
      V2: { value: null, unit: 'L' },
      T2: { value: 80, unit: 'C' },
    });
    expect(errRes.ok).toBe(false);
    expect(errRes.error).toContain('0 K');
    expect(errRes.errorField).toBe('T1');
  });

  it('solves Gay-Lussac law accurately', () => {
    const res = service.solveGayLussac('P2', {
      P1: { value: 2, unit: 'atm' },
      T1: { value: 300, unit: 'K' },
      P2: { value: null, unit: 'atm' },
      T2: { value: 450, unit: 'K' },
    });
    expect(res.ok).toBe(true);
    expect(res.resultValue).toBeCloseTo(3, 6);
  });

  it('solves Combined gas law accurately', () => {
    const res = service.solveCombinada('V2', {
      P1: { value: 1, unit: 'atm' },
      V1: { value: 15, unit: 'L' },
      T1: { value: 27, unit: 'C' },
      P2: { value: 0.45, unit: 'atm' },
      V2: { value: null, unit: 'L' },
      T2: { value: -23, unit: 'C' },
    });
    expect(res.ok).toBe(true);
    // (1 * 15 * 250.15) / (300.15 * 0.45) = 27.78055...
    expect(res.resultValue).toBeCloseTo((1 * 15 * 250.15) / (300.15 * 0.45), 4);
  });

  it('solves Ideal Gas law for all unknowns', () => {
    const pRes = service.solveIdealGas('P', {
      P: { value: null, unit: 'atm' },
      V: { value: 12, unit: 'L' },
      n: { value: 2.5, unit: 'mol' },
      T: { value: 30, unit: 'C' },
    });
    expect(pRes.ok).toBe(true);
    const expectedP = (2.5 * GAS_CONSTANT_R * 303.15) / 12;
    expect(pRes.resultValue).toBeCloseTo(expectedP, 5);
  });

  it('solves Van der Waals for V using Newton-Raphson and verifies residual is near zero', () => {
    const co2 = VAN_DER_WAALS_GASES[0];
    const P = 15;
    const n = 3;
    const T = 300;
    const res = service.solveVanDerWaals('V', {
      P: { value: P, unit: 'atm' },
      V: { value: null, unit: 'L' },
      n: { value: n, unit: 'mol' },
      T: { value: T, unit: 'K' },
      a: co2.a,
      b: co2.b,
    });

    expect(res.ok).toBe(true);
    const V = res.resultBaseValue!;
    expect(V).toBeGreaterThan(n * co2.b);
    const residual = (P + (co2.a * n * n) / (V * V)) * (V - n * co2.b) - n * GAS_CONSTANT_R * T;
    expect(Math.abs(residual)).toBeLessThan(1e-7);
    expect(res.simulation?.realGasComparison).toBeTruthy();
  });

  it('solves Van der Waals for P, T, and n and validates V > nb', () => {
    const co2 = VAN_DER_WAALS_GASES[0];
    const n = 2;
    const V = 4;
    const T = 320;

    const pRes = service.solveVanDerWaals('P', {
      P: { value: null, unit: 'atm' },
      V: { value: V, unit: 'L' },
      n: { value: n, unit: 'mol' },
      T: { value: T, unit: 'K' },
      a: co2.a,
      b: co2.b,
    });
    expect(pRes.ok).toBe(true);
    const calcP = pRes.resultBaseValue!;

    // Invertir para resolver n usando el P calculado
    const nRes = service.solveVanDerWaals('n', {
      P: { value: calcP, unit: 'atm' },
      V: { value: V, unit: 'L' },
      n: { value: null, unit: 'mol' },
      T: { value: T, unit: 'K' },
      a: co2.a,
      b: co2.b,
    });
    expect(nRes.ok).toBe(true);
    expect(nRes.resultBaseValue).toBeCloseTo(n, 5);

    // Validar error cuando V <= n * b
    const invalidVol = service.solveVanDerWaals('P', {
      P: { value: null, unit: 'atm' },
      V: { value: 0.05, unit: 'L' },
      n: { value: 2, unit: 'mol' },
      T: { value: 300, unit: 'K' },
      a: co2.a,
      b: co2.b,
    });
    expect(invalidVol.ok).toBe(false);
    expect(invalidVol.error).toContain('covolumen');
  });
});
