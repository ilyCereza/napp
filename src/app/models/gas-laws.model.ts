export type PressureUnit = 'atm' | 'Pa' | 'kPa' | 'mmHg' | 'bar' | 'psi';
export type VolumeUnit = 'L' | 'mL' | 'm3';
export type TemperatureUnit = 'K' | 'C' | 'F';
export type AmountUnit = 'mol' | 'mmol';

export type AnyUnit = PressureUnit | VolumeUnit | TemperatureUnit | AmountUnit;
export type PhysicalQuantity = 'pressure' | 'volume' | 'temperature' | 'amount';

export interface UnitOption<T extends AnyUnit = AnyUnit> {
  value: T;
  label: string;
  symbol: string;
}

export type LawId = 'boyle' | 'charles' | 'gay' | 'combinada' | 'ideales' | 'van';

export type BoyleUnknown = 'P1' | 'V1' | 'P2' | 'V2';
export type CharlesUnknown = 'V1' | 'T1' | 'V2' | 'T2';
export type GayLussacUnknown = 'P1' | 'T1' | 'P2' | 'T2';
export type CombinadaUnknown = 'P1' | 'V1' | 'T1' | 'P2' | 'V2' | 'T2';
export type IdealGasUnknown = 'P' | 'V' | 'n' | 'T';
export type VanDerWaalsUnknown = 'P' | 'V' | 'n' | 'T';

export interface ConvertedDatum {
  variable: string;
  originalDisplay: string;
  convertedDisplay: string;
  wasConverted: boolean;
}

export interface CalculationStep {
  convertedData: ConvertedDatum[];
  originalFormula: string;
  solvedFormula: string;
  substitution: string;
  baseResultDisplay: string;
  finalResultDisplay: string;
  extraNotes: string[];
}

export interface GasVisualState {
  label: string;
  pressureAtm: number;
  volumeL: number;
  temperatureK: number;
  moles: number;
}

export interface RealGasComparison {
  idealValueDisplay: string;
  realValueDisplay: string;
  percentDeviation: number;
  compressibilityZ: number;
  dominantEffect: 'atractivas' | 'repulsivas' | 'ideal';
  iterations?: number;
}

export interface SimulationData {
  mode: 'two-state' | 'single-state' | 'real-gas';
  constantNote: string;
  state1: GasVisualState;
  state2?: GasVisualState;
  realGasComparison?: RealGasComparison;
}

export interface CalculationResult {
  ok: boolean;
  error?: string;
  errorField?: string;
  errorFields?: string[];
  unknownKey?: string;
  unknownLabel?: string;
  resultValue?: number;
  resultBaseValue?: number;
  resultUnit?: AnyUnit;
  steps?: CalculationStep;
  simulation?: SimulationData;
}

export interface VanDerWaalsGas {
  id: string;
  name: string;
  formula: string;
  /** Constante a en (L^2 * atm) / mol^2 */
  a: number;
  /** Constante b en L / mol */
  b: number;
  description: string;
}

export interface LawTheoryInfo {
  id: LawId;
  title: string;
  shortTitle: string;
  subtitle: string;
  formula: string;
  constantBadge: string;
  summary: string;
  explanation: string;
  applications: string[];
  exampleStatement: string;
  route: string;
}

export interface VariableInputValue<U extends AnyUnit = AnyUnit> {
  value: number | null;
  unit: U;
}
