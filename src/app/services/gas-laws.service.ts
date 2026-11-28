import { Injectable, inject } from '@angular/core';
import {
  AmountUnit,
  AnyUnit,
  BoyleUnknown,
  CalculationResult,
  CharlesUnknown,
  CombinadaUnknown,
  ConvertedDatum,
  GayLussacUnknown,
  IdealGasUnknown,
  LawId,
  LawTheoryInfo,
  PhysicalQuantity,
  PressureUnit,
  RealGasComparison,
  TemperatureUnit,
  VanDerWaalsGas,
  VanDerWaalsUnknown,
  VariableInputValue,
  VolumeUnit,
} from '../models/gas-laws.model';
import { UnitConverterService } from './unit-converter.service';

/** Constante universal de los gases ideales en L·atm/(mol·K) */
export const GAS_CONSTANT_R = 0.082057366;

export const VAN_DER_WAALS_GASES: readonly VanDerWaalsGas[] = [
  {
    id: 'CO2',
    name: 'Dióxido de carbono',
    formula: 'CO₂',
    a: 3.592,
    b: 0.04267,
    description: 'Fuerzas intermoleculares moderadas; ideal para observar desviaciones reales.',
  },
  {
    id: 'N2',
    name: 'Nitrógeno',
    formula: 'N₂',
    a: 1.39,
    b: 0.03913,
    description: 'Componente principal del aire; comportamiento cercano al ideal a baja presión.',
  },
  {
    id: 'O2',
    name: 'Oxígeno',
    formula: 'O₂',
    a: 1.36,
    b: 0.03183,
    description: 'Gas diatómico esencial en combustión y respiración.',
  },
  {
    id: 'H2O',
    name: 'Vapor de agua',
    formula: 'H₂O',
    a: 5.464,
    b: 0.03049,
    description: 'Puentes de hidrógeno fuertes (constante a elevada).',
  },
  {
    id: 'NH3',
    name: 'Amoniaco',
    formula: 'NH₃',
    a: 4.17,
    b: 0.03707,
    description: 'Gas polar usado en refrigeración industrial.',
  },
  {
    id: 'CH4',
    name: 'Metano',
    formula: 'CH₄',
    a: 2.253,
    b: 0.04278,
    description: 'Principal hidrocarburo del gas natural.',
  },
  {
    id: 'H2',
    name: 'Hidrógeno',
    formula: 'H₂',
    a: 0.2444,
    b: 0.02661,
    description: 'Gas muy ligero con atracciones intermoleculares mínimas.',
  },
  {
    id: 'He',
    name: 'Helio',
    formula: 'He',
    a: 0.03412,
    b: 0.0237,
    description: 'Gas noble muy próximo al comportamiento de gas ideal.',
  },
  {
    id: 'Ar',
    name: 'Argón',
    formula: 'Ar',
    a: 1.345,
    b: 0.03219,
    description: 'Gas noble inerte usado en soldadura e iluminación.',
  },
  {
    id: 'Cl2',
    name: 'Cloro',
    formula: 'Cl₂',
    a: 6.493,
    b: 0.05622,
    description: 'Molécula pesada y polarizable con gran desviación de la idealidad.',
  },
];

export const LAWS_CATALOG: readonly LawTheoryInfo[] = [
  {
    id: 'boyle',
    title: 'Ley de Boyle-Mariotte',
    shortTitle: 'Ley de Boyle',
    subtitle: 'Proceso isotérmico (T y n constantes)',
    formula: 'P₁ · V₁ = P₂ · V₂',
    constantBadge: 'T constante',
    summary: 'La presión y el volumen de un gas son inversamente proporcionales a temperatura constante.',
    explanation:
      'A temperatura y cantidad de gas constantes, si el volumen del recipiente disminuye, las moléculas colisionan con mayor frecuencia contra las paredes, incrementando proporcionalmente la presión del sistema.',
    applications: [
      'Funcionamiento de jeringas y bombas de vacío.',
      'Expansión de burbujas de aire al ascender en el buceo.',
      'Compresión de gases en pistones y cilindros industriales.',
    ],
    exampleStatement:
      'Un gas ocupa 4.0 L a 1.5 atm. Si se comprime isotérmicamente hasta un volumen de 1.2 L, ¿cuál será la nueva presión?',
    route: '/inicio-boyle',
  },
  {
    id: 'charles',
    title: 'Ley de Charles',
    shortTitle: 'Ley de Charles',
    subtitle: 'Proceso isobárico (P y n constantes)',
    formula: 'V₁ / T₁ = V₂ / T₂',
    constantBadge: 'P constante',
    summary: 'El volumen de un gas es directamente proporcional a su temperatura absoluta a presión constante.',
    explanation:
      'Al calentar un gas manteniendo constante su presión, aumenta la energía cinética promedio de las moléculas; para mantener la misma presión, el recipiente debe expandirse proporcionalmente a la temperatura en Kelvin.',
    applications: [
      'Ascenso de globos aerostáticos al calentar el aire interior.',
      'Dilatación térmica de neumáticos en días calurosos.',
      'Termómetros de gas a presión constante.',
    ],
    exampleStatement:
      'Un globo contiene 2.5 L de aire a 20 °C. Si se calienta a presión constante hasta 80 °C, ¿qué volumen ocupará?',
    route: '/inicio-charles',
  },
  {
    id: 'gay',
    title: 'Ley de Gay-Lussac',
    shortTitle: 'Ley de Gay-Lussac',
    subtitle: 'Proceso isocórico (V y n constantes)',
    formula: 'P₁ / T₁ = P₂ / T₂',
    constantBadge: 'V constante',
    summary: 'La presión de un gas es directamente proporcional a su temperatura absoluta a volumen constante.',
    explanation:
      'En un recipiente rígido (volumen constante), incrementar la temperatura absoluta hace que las moléculas se muevan más rápido e impacten con mayor fuerza y frecuencia contra las paredes, aumentando la presión.',
    applications: [
      'Ollas a presión y autoclaves de esterilización.',
      'Precaución con envases en aerosol expuestos al calor.',
      'Incremento de presión en cilindros rígidos de gas almacenados al sol.',
    ],
    exampleStatement:
      'Un tanque rígido almacena gas a 2.0 atm y 25 °C. Si la temperatura sube a 120 °C, ¿qué presión alcanzará el tanque?',
    route: '/inicio-gay',
  },
  {
    id: 'combinada',
    title: 'Ley Combinada de los Gases',
    shortTitle: 'Ley Combinada',
    subtitle: 'Cantidad de sustancia constante (n constante)',
    formula: '(P₁ · V₁) / T₁ = (P₂ · V₂) / T₂',
    constantBadge: 'n constante',
    summary: 'Integra las leyes de Boyle, Charles y Gay-Lussac cuando P, V y T varían simultáneamente.',
    explanation:
      'Cuando una masa fija de gas cambia de un estado termodinámico inicial a uno final modificando presión, volumen y temperatura a la vez, la relación PV/T permanece constante.',
    applications: [
      'Análisis de globos meteorológicos a distintas altitudes y temperaturas.',
      'Corrección de volúmenes de gas a condiciones normales (CNTP / STP).',
      'Ciclos termodinámicos en motores y compresores.',
    ],
    exampleStatement:
      'Un globo meteorológico tiene 15 L de helio a 1.0 atm y 27 °C. Al subir, la presión cae a 0.45 atm y la temperatura a -23 °C. ¿Cuál es su nuevo volumen?',
    route: '/inicio-combinada',
  },
  {
    id: 'ideales',
    title: 'Ley de los Gases Ideales',
    shortTitle: 'Gases Ideales',
    subtitle: 'Ecuación de estado ideal (R = 0.08206 L·atm/mol·K)',
    formula: 'P · V = n · R · T',
    constantBadge: 'Gas Ideal',
    summary: 'Relaciona presión, volumen, temperatura y moles de un gas ideal en un único estado.',
    explanation:
      'Modela un gas teórico cuyas moléculas tienen volumen despreciable y no ejercen fuerzas atractivas ni repulsivas entre sí. Es altamente precisa a presiones bajas y temperaturas moderadas o altas.',
    applications: [
      'Cálculo de moles producidos en reacciones químicas con gases.',
      'Dimensionamiento de tanques de almacenamiento de gases industriales.',
      'Diseño de bolsas de aire (airbags) automotrices.',
    ],
    exampleStatement:
      'Calcula la presión ejercida por 2.5 mol de oxígeno contenidos en un cilindro de 12 L a 30 °C.',
    route: '/inicio-ideales',
  },
  {
    id: 'van',
    title: 'Ecuación de Van der Waals',
    shortTitle: 'Van der Waals',
    subtitle: 'Gases reales (corrección de volumen y atracción)',
    formula: '(P + a·n²/V²)(V - n·b) = n · R · T',
    constantBadge: 'Gas Real',
    summary: 'Corrige la ley ideal considerando el volumen molecular (b) y las fuerzas intermoleculares (a).',
    explanation:
      'A altas presiones o bajas temperaturas los gases reales se desvían del comportamiento ideal. El término a·n²/V² corrige la reducción de presión por atracciones moleculares, mientras que n·b descuenta el volumen ocupado por las propias moléculas.',
    applications: [
      'Licuefacción de gases y refrigeración criogénica.',
      'Diseño de reactores químicos y gasoductos de alta presión.',
      'Predicción del factor de compresibilidad Z y puntos críticos.',
    ],
    exampleStatement:
      'Determina el volumen real de 3.0 mol de CO₂ (a = 3.592, b = 0.04267) a 15 atm y 300 K usando Newton-Raphson.',
    route: '/inicio-van',
  },
];

@Injectable({
  providedIn: 'root',
})
export class GasLawsService {
  private readonly converter = inject(UnitConverterService);

  getLawInfo(id: LawId): LawTheoryInfo {
    const found = LAWS_CATALOG.find((law) => law.id === id);
    if (!found) {
      throw new Error(`Ley no encontrada: ${id}`);
    }
    return found;
  }

  solveBoyle(
    unknown: BoyleUnknown,
    inputs: {
      P1: VariableInputValue<PressureUnit>;
      V1: VariableInputValue<VolumeUnit>;
      P2: VariableInputValue<PressureUnit>;
      V2: VariableInputValue<VolumeUnit>;
    }
  ): CalculationResult {
    const converted: ConvertedDatum[] = [];
    const vals: Partial<Record<BoyleUnknown, number>> = {};

    const specs: { key: BoyleUnknown; qty: PhysicalQuantity; label: string }[] = [
      { key: 'P1', qty: 'pressure', label: 'Presión inicial (P₁)' },
      { key: 'V1', qty: 'volume', label: 'Volumen inicial (V₁)' },
      { key: 'P2', qty: 'pressure', label: 'Presión final (P₂)' },
      { key: 'V2', qty: 'volume', label: 'Volumen final (V₂)' },
    ];

    const errorFields: string[] = [];
    let firstError: string | undefined;

    for (const spec of specs) {
      if (spec.key === unknown) continue;
      const check = this.validateAndConvert(spec.key, inputs[spec.key], spec.qty, spec.label);
      if (!check.ok) {
        if (!firstError) firstError = check.error;
        errorFields.push(check.errorField);
        continue;
      }
      vals[spec.key] = check.baseValue;
      converted.push(check.datum);
    }

    if (errorFields.length > 0) {
      const extra =
        errorFields.length > 1
          ? ` (y ${errorFields.length - 1} ${errorFields.length - 1 === 1 ? 'campo más' : 'campos más'} por completar)`
          : '';
      return {
        ok: false,
        error: `${firstError}${extra}`,
        errorField: errorFields[0],
        errorFields,
      };
    }

    let baseResult = 0;
    let solvedFormula = '';
    let substitution = '';
    const f = (n: number) => this.converter.formatNumber(n);

    switch (unknown) {
      case 'P1':
        baseResult = (vals.P2! * vals.V2!) / vals.V1!;
        solvedFormula = 'P₁ = (P₂ · V₂) / V₁';
        substitution = `P₁ = (${f(vals.P2!)} atm · ${f(vals.V2!)} L) / ${f(vals.V1!)} L`;
        vals.P1 = baseResult;
        break;
      case 'V1':
        baseResult = (vals.P2! * vals.V2!) / vals.P1!;
        solvedFormula = 'V₁ = (P₂ · V₂) / P₁';
        substitution = `V₁ = (${f(vals.P2!)} atm · ${f(vals.V2!)} L) / ${f(vals.P1!)} atm`;
        vals.V1 = baseResult;
        break;
      case 'P2':
        baseResult = (vals.P1! * vals.V1!) / vals.V2!;
        solvedFormula = 'P₂ = (P₁ · V₁) / V₂';
        substitution = `P₂ = (${f(vals.P1!)} atm · ${f(vals.V1!)} L) / ${f(vals.V2!)} L`;
        vals.P2 = baseResult;
        break;
      case 'V2':
        baseResult = (vals.P1! * vals.V1!) / vals.P2!;
        solvedFormula = 'V₂ = (P₁ · V₁) / P₂';
        substitution = `V₂ = (${f(vals.P1!)} atm · ${f(vals.V1!)} L) / ${f(vals.P2!)} atm`;
        vals.V2 = baseResult;
        break;
    }

    const targetSpec = specs.find((s) => s.key === unknown)!;
    const targetUnit = inputs[unknown].unit;
    const finalValue = this.converter.fromBase(baseResult, targetUnit, targetSpec.qty);
    const baseUnitSymbol = this.converter.getSymbol(this.converter.getBaseUnit(targetSpec.qty));
    const targetUnitSymbol = this.converter.getSymbol(targetUnit);

    return {
      ok: true,
      unknownKey: unknown,
      unknownLabel: targetSpec.label,
      resultValue: finalValue,
      resultBaseValue: baseResult,
      resultUnit: targetUnit,
      steps: {
        convertedData: converted,
        originalFormula: 'P₁ · V₁ = P₂ · V₂',
        solvedFormula,
        substitution,
        baseResultDisplay: `${unknown} = ${f(baseResult)} ${baseUnitSymbol}`,
        finalResultDisplay: `${unknown} = ${f(finalValue)} ${targetUnitSymbol}`,
        extraNotes: [
          `Constante isotérmica del sistema: P · V = ${f(vals.P1! * vals.V1!)} atm·L`,
        ],
      },
      simulation: {
        mode: 'two-state',
        constantNote: 'Temperatura (T) constante',
        state1: { label: 'Estado 1', pressureAtm: vals.P1!, volumeL: vals.V1!, temperatureK: 298.15, moles: 1 },
        state2: { label: 'Estado 2', pressureAtm: vals.P2!, volumeL: vals.V2!, temperatureK: 298.15, moles: 1 },
      },
    };
  }

  solveCharles(
    unknown: CharlesUnknown,
    inputs: {
      V1: VariableInputValue<VolumeUnit>;
      T1: VariableInputValue<TemperatureUnit>;
      V2: VariableInputValue<VolumeUnit>;
      T2: VariableInputValue<TemperatureUnit>;
    }
  ): CalculationResult {
    const converted: ConvertedDatum[] = [];
    const vals: Partial<Record<CharlesUnknown, number>> = {};

    const specs: { key: CharlesUnknown; qty: PhysicalQuantity; label: string }[] = [
      { key: 'V1', qty: 'volume', label: 'Volumen inicial (V₁)' },
      { key: 'T1', qty: 'temperature', label: 'Temperatura inicial (T₁)' },
      { key: 'V2', qty: 'volume', label: 'Volumen final (V₂)' },
      { key: 'T2', qty: 'temperature', label: 'Temperatura final (T₂)' },
    ];

    const errorFields: string[] = [];
    let firstError: string | undefined;

    for (const spec of specs) {
      if (spec.key === unknown) continue;
      const check = this.validateAndConvert(spec.key, inputs[spec.key], spec.qty, spec.label);
      if (!check.ok) {
        if (!firstError) firstError = check.error;
        errorFields.push(check.errorField);
        continue;
      }
      vals[spec.key] = check.baseValue;
      converted.push(check.datum);
    }

    if (errorFields.length > 0) {
      const extra =
        errorFields.length > 1
          ? ` (y ${errorFields.length - 1} ${errorFields.length - 1 === 1 ? 'campo más' : 'campos más'} por completar)`
          : '';
      return {
        ok: false,
        error: `${firstError}${extra}`,
        errorField: errorFields[0],
        errorFields,
      };
    }

    let baseResult = 0;
    let solvedFormula = '';
    let substitution = '';
    const f = (n: number) => this.converter.formatNumber(n);

    switch (unknown) {
      case 'V1':
        baseResult = (vals.V2! * vals.T1!) / vals.T2!;
        solvedFormula = 'V₁ = (V₂ · T₁) / T₂';
        substitution = `V₁ = (${f(vals.V2!)} L · ${f(vals.T1!)} K) / ${f(vals.T2!)} K`;
        vals.V1 = baseResult;
        break;
      case 'T1':
        baseResult = (vals.V1! * vals.T2!) / vals.V2!;
        solvedFormula = 'T₁ = (V₁ · T₂) / V₂';
        substitution = `T₁ = (${f(vals.V1!)} L · ${f(vals.T2!)} K) / ${f(vals.V2!)} L`;
        vals.T1 = baseResult;
        break;
      case 'V2':
        baseResult = (vals.V1! * vals.T2!) / vals.T1!;
        solvedFormula = 'V₂ = (V₁ · T₂) / T₁';
        substitution = `V₂ = (${f(vals.V1!)} L · ${f(vals.T2!)} K) / ${f(vals.T1!)} K`;
        vals.V2 = baseResult;
        break;
      case 'T2':
        baseResult = (vals.V2! * vals.T1!) / vals.V1!;
        solvedFormula = 'T₂ = (V₂ · T₁) / V₁';
        substitution = `T₂ = (${f(vals.V2!)} L · ${f(vals.T1!)} K) / ${f(vals.V1!)} L`;
        vals.T2 = baseResult;
        break;
    }

    const targetSpec = specs.find((s) => s.key === unknown)!;
    const targetUnit = inputs[unknown].unit;
    const finalValue = this.converter.fromBase(baseResult, targetUnit, targetSpec.qty);
    const baseUnitSymbol = this.converter.getSymbol(this.converter.getBaseUnit(targetSpec.qty));
    const targetUnitSymbol = this.converter.getSymbol(targetUnit);

    return {
      ok: true,
      unknownKey: unknown,
      unknownLabel: targetSpec.label,
      resultValue: finalValue,
      resultBaseValue: baseResult,
      resultUnit: targetUnit,
      steps: {
        convertedData: converted,
        originalFormula: 'V₁ / T₁ = V₂ / T₂',
        solvedFormula,
        substitution,
        baseResultDisplay: `${unknown} = ${f(baseResult)} ${baseUnitSymbol}`,
        finalResultDisplay: `${unknown} = ${f(finalValue)} ${targetUnitSymbol}`,
        extraNotes: [
          'Las temperaturas siempre se convierten a escala absoluta (Kelvin) para los cálculos.',
          `Relación isobárica V / T = ${f(vals.V1! / vals.T1!)} L/K`,
        ],
      },
      simulation: {
        mode: 'two-state',
        constantNote: 'Presión (P) constante',
        state1: { label: 'Estado 1', pressureAtm: 1, volumeL: vals.V1!, temperatureK: vals.T1!, moles: 1 },
        state2: { label: 'Estado 2', pressureAtm: 1, volumeL: vals.V2!, temperatureK: vals.T2!, moles: 1 },
      },
    };
  }

  solveGayLussac(
    unknown: GayLussacUnknown,
    inputs: {
      P1: VariableInputValue<PressureUnit>;
      T1: VariableInputValue<TemperatureUnit>;
      P2: VariableInputValue<PressureUnit>;
      T2: VariableInputValue<TemperatureUnit>;
    }
  ): CalculationResult {
    const converted: ConvertedDatum[] = [];
    const vals: Partial<Record<GayLussacUnknown, number>> = {};

    const specs: { key: GayLussacUnknown; qty: PhysicalQuantity; label: string }[] = [
      { key: 'P1', qty: 'pressure', label: 'Presión inicial (P₁)' },
      { key: 'T1', qty: 'temperature', label: 'Temperatura inicial (T₁)' },
      { key: 'P2', qty: 'pressure', label: 'Presión final (P₂)' },
      { key: 'T2', qty: 'temperature', label: 'Temperatura final (T₂)' },
    ];

    const errorFields: string[] = [];
    let firstError: string | undefined;

    for (const spec of specs) {
      if (spec.key === unknown) continue;
      const check = this.validateAndConvert(spec.key, inputs[spec.key], spec.qty, spec.label);
      if (!check.ok) {
        if (!firstError) firstError = check.error;
        errorFields.push(check.errorField);
        continue;
      }
      vals[spec.key] = check.baseValue;
      converted.push(check.datum);
    }

    if (errorFields.length > 0) {
      const extra =
        errorFields.length > 1
          ? ` (y ${errorFields.length - 1} ${errorFields.length - 1 === 1 ? 'campo más' : 'campos más'} por completar)`
          : '';
      return {
        ok: false,
        error: `${firstError}${extra}`,
        errorField: errorFields[0],
        errorFields,
      };
    }

    let baseResult = 0;
    let solvedFormula = '';
    let substitution = '';
    const f = (n: number) => this.converter.formatNumber(n);

    switch (unknown) {
      case 'P1':
        baseResult = (vals.P2! * vals.T1!) / vals.T2!;
        solvedFormula = 'P₁ = (P₂ · T₁) / T₂';
        substitution = `P₁ = (${f(vals.P2!)} atm · ${f(vals.T1!)} K) / ${f(vals.T2!)} K`;
        vals.P1 = baseResult;
        break;
      case 'T1':
        baseResult = (vals.P1! * vals.T2!) / vals.P2!;
        solvedFormula = 'T₁ = (P₁ · T₂) / P₂';
        substitution = `T₁ = (${f(vals.P1!)} atm · ${f(vals.T2!)} K) / ${f(vals.P2!)} atm`;
        vals.T1 = baseResult;
        break;
      case 'P2':
        baseResult = (vals.P1! * vals.T2!) / vals.T1!;
        solvedFormula = 'P₂ = (P₁ · T₂) / T₁';
        substitution = `P₂ = (${f(vals.P1!)} atm · ${f(vals.T2!)} K) / ${f(vals.T1!)} K`;
        vals.P2 = baseResult;
        break;
      case 'T2':
        baseResult = (vals.P2! * vals.T1!) / vals.P1!;
        solvedFormula = 'T₂ = (P₂ · T₁) / P₁';
        substitution = `T₂ = (${f(vals.P2!)} atm · ${f(vals.T1!)} K) / ${f(vals.P1!)} atm`;
        vals.T2 = baseResult;
        break;
    }

    const targetSpec = specs.find((s) => s.key === unknown)!;
    const targetUnit = inputs[unknown].unit;
    const finalValue = this.converter.fromBase(baseResult, targetUnit, targetSpec.qty);
    const baseUnitSymbol = this.converter.getSymbol(this.converter.getBaseUnit(targetSpec.qty));
    const targetUnitSymbol = this.converter.getSymbol(targetUnit);

    return {
      ok: true,
      unknownKey: unknown,
      unknownLabel: targetSpec.label,
      resultValue: finalValue,
      resultBaseValue: baseResult,
      resultUnit: targetUnit,
      steps: {
        convertedData: converted,
        originalFormula: 'P₁ / T₁ = P₂ / T₂',
        solvedFormula,
        substitution,
        baseResultDisplay: `${unknown} = ${f(baseResult)} ${baseUnitSymbol}`,
        finalResultDisplay: `${unknown} = ${f(finalValue)} ${targetUnitSymbol}`,
        extraNotes: [
          'El recipiente es rígido (volumen constante) y la temperatura se expresa en Kelvin.',
          `Relación isocórica P / T = ${f(vals.P1! / vals.T1!)} atm/K`,
        ],
      },
      simulation: {
        mode: 'two-state',
        constantNote: 'Volumen (V) constante',
        state1: { label: 'Estado 1', pressureAtm: vals.P1!, volumeL: 5, temperatureK: vals.T1!, moles: 1 },
        state2: { label: 'Estado 2', pressureAtm: vals.P2!, volumeL: 5, temperatureK: vals.T2!, moles: 1 },
      },
    };
  }

  solveCombinada(
    unknown: CombinadaUnknown,
    inputs: {
      P1: VariableInputValue<PressureUnit>;
      V1: VariableInputValue<VolumeUnit>;
      T1: VariableInputValue<TemperatureUnit>;
      P2: VariableInputValue<PressureUnit>;
      V2: VariableInputValue<VolumeUnit>;
      T2: VariableInputValue<TemperatureUnit>;
    }
  ): CalculationResult {
    const converted: ConvertedDatum[] = [];
    const vals: Partial<Record<CombinadaUnknown, number>> = {};

    const specs: { key: CombinadaUnknown; qty: PhysicalQuantity; label: string }[] = [
      { key: 'P1', qty: 'pressure', label: 'Presión inicial (P₁)' },
      { key: 'V1', qty: 'volume', label: 'Volumen inicial (V₁)' },
      { key: 'T1', qty: 'temperature', label: 'Temperatura inicial (T₁)' },
      { key: 'P2', qty: 'pressure', label: 'Presión final (P₂)' },
      { key: 'V2', qty: 'volume', label: 'Volumen final (V₂)' },
      { key: 'T2', qty: 'temperature', label: 'Temperatura final (T₂)' },
    ];

    const errorFields: string[] = [];
    let firstError: string | undefined;

    for (const spec of specs) {
      if (spec.key === unknown) continue;
      const check = this.validateAndConvert(spec.key, inputs[spec.key], spec.qty, spec.label);
      if (!check.ok) {
        if (!firstError) firstError = check.error;
        errorFields.push(check.errorField);
        continue;
      }
      vals[spec.key] = check.baseValue;
      converted.push(check.datum);
    }

    if (errorFields.length > 0) {
      const extra =
        errorFields.length > 1
          ? ` (y ${errorFields.length - 1} ${errorFields.length - 1 === 1 ? 'campo más' : 'campos más'} por completar)`
          : '';
      return {
        ok: false,
        error: `${firstError}${extra}`,
        errorField: errorFields[0],
        errorFields,
      };
    }

    let baseResult = 0;
    let solvedFormula = '';
    let substitution = '';
    const f = (n: number) => this.converter.formatNumber(n);

    switch (unknown) {
      case 'P1':
        baseResult = (vals.P2! * vals.V2! * vals.T1!) / (vals.T2! * vals.V1!);
        solvedFormula = 'P₁ = (P₂ · V₂ · T₁) / (T₂ · V₁)';
        substitution = `P₁ = (${f(vals.P2!)} · ${f(vals.V2!)} · ${f(vals.T1!)}) / (${f(vals.T2!)} · ${f(vals.V1!)})`;
        vals.P1 = baseResult;
        break;
      case 'V1':
        baseResult = (vals.P2! * vals.V2! * vals.T1!) / (vals.T2! * vals.P1!);
        solvedFormula = 'V₁ = (P₂ · V₂ · T₁) / (T₂ · P₁)';
        substitution = `V₁ = (${f(vals.P2!)} · ${f(vals.V2!)} · ${f(vals.T1!)}) / (${f(vals.T2!)} · ${f(vals.P1!)})`;
        vals.V1 = baseResult;
        break;
      case 'T1':
        baseResult = (vals.P1! * vals.V1! * vals.T2!) / (vals.P2! * vals.V2!);
        solvedFormula = 'T₁ = (P₁ · V₁ · T₂) / (P₂ · V₂)';
        substitution = `T₁ = (${f(vals.P1!)} · ${f(vals.V1!)} · ${f(vals.T2!)}) / (${f(vals.P2!)} · ${f(vals.V2!)})`;
        vals.T1 = baseResult;
        break;
      case 'P2':
        baseResult = (vals.P1! * vals.V1! * vals.T2!) / (vals.T1! * vals.V2!);
        solvedFormula = 'P₂ = (P₁ · V₁ · T₂) / (T₁ · V₂)';
        substitution = `P₂ = (${f(vals.P1!)} · ${f(vals.V1!)} · ${f(vals.T2!)}) / (${f(vals.T1!)} · ${f(vals.V2!)})`;
        vals.P2 = baseResult;
        break;
      case 'V2':
        baseResult = (vals.P1! * vals.V1! * vals.T2!) / (vals.T1! * vals.P2!);
        solvedFormula = 'V₂ = (P₁ · V₁ · T₂) / (T₁ · P₂)';
        substitution = `V₂ = (${f(vals.P1!)} · ${f(vals.V1!)} · ${f(vals.T2!)}) / (${f(vals.T1!)} · ${f(vals.P2!)})`;
        vals.V2 = baseResult;
        break;
      case 'T2':
        baseResult = (vals.P2! * vals.V2! * vals.T1!) / (vals.P1! * vals.V1!);
        solvedFormula = 'T₂ = (P₂ · V₂ · T₁) / (P₁ · V₁)';
        substitution = `T₂ = (${f(vals.P2!)} · ${f(vals.V2!)} · ${f(vals.T1!)}) / (${f(vals.P1!)} · ${f(vals.V1!)})`;
        vals.T2 = baseResult;
        break;
    }

    const targetSpec = specs.find((s) => s.key === unknown)!;
    const targetUnit = inputs[unknown].unit;
    const finalValue = this.converter.fromBase(baseResult, targetUnit, targetSpec.qty);
    const baseUnitSymbol = this.converter.getSymbol(this.converter.getBaseUnit(targetSpec.qty));
    const targetUnitSymbol = this.converter.getSymbol(targetUnit);

    return {
      ok: true,
      unknownKey: unknown,
      unknownLabel: targetSpec.label,
      resultValue: finalValue,
      resultBaseValue: baseResult,
      resultUnit: targetUnit,
      steps: {
        convertedData: converted,
        originalFormula: '(P₁ · V₁) / T₁ = (P₂ · V₂) / T₂',
        solvedFormula,
        substitution,
        baseResultDisplay: `${unknown} = ${f(baseResult)} ${baseUnitSymbol}`,
        finalResultDisplay: `${unknown} = ${f(finalValue)} ${targetUnitSymbol}`,
        extraNotes: [
          `Constante combinada (P · V) / T = ${f((vals.P1! * vals.V1!) / vals.T1!)} (atm·L)/K`,
        ],
      },
      simulation: {
        mode: 'two-state',
        constantNote: 'Cantidad de moles (n) constante',
        state1: { label: 'Estado 1', pressureAtm: vals.P1!, volumeL: vals.V1!, temperatureK: vals.T1!, moles: 1 },
        state2: { label: 'Estado 2', pressureAtm: vals.P2!, volumeL: vals.V2!, temperatureK: vals.T2!, moles: 1 },
      },
    };
  }

  solveIdealGas(
    unknown: IdealGasUnknown,
    inputs: {
      P: VariableInputValue<PressureUnit>;
      V: VariableInputValue<VolumeUnit>;
      n: VariableInputValue<AmountUnit>;
      T: VariableInputValue<TemperatureUnit>;
    }
  ): CalculationResult {
    const converted: ConvertedDatum[] = [];
    const vals: Partial<Record<IdealGasUnknown, number>> = {};

    const specs: { key: IdealGasUnknown; qty: PhysicalQuantity; label: string }[] = [
      { key: 'P', qty: 'pressure', label: 'Presión (P)' },
      { key: 'V', qty: 'volume', label: 'Volumen (V)' },
      { key: 'n', qty: 'amount', label: 'Moles (n)' },
      { key: 'T', qty: 'temperature', label: 'Temperatura (T)' },
    ];

    const errorFields: string[] = [];
    let firstError: string | undefined;

    for (const spec of specs) {
      if (spec.key === unknown) continue;
      const check = this.validateAndConvert(spec.key, inputs[spec.key], spec.qty, spec.label);
      if (!check.ok) {
        if (!firstError) firstError = check.error;
        errorFields.push(check.errorField);
        continue;
      }
      vals[spec.key] = check.baseValue;
      converted.push(check.datum);
    }

    if (errorFields.length > 0) {
      const extra =
        errorFields.length > 1
          ? ` (y ${errorFields.length - 1} ${errorFields.length - 1 === 1 ? 'campo más' : 'campos más'} por completar)`
          : '';
      return {
        ok: false,
        error: `${firstError}${extra}`,
        errorField: errorFields[0],
        errorFields,
      };
    }

    let baseResult = 0;
    let solvedFormula = '';
    let substitution = '';
    const f = (n: number) => this.converter.formatNumber(n);
    const rText = '0.08206';

    switch (unknown) {
      case 'P':
        baseResult = (vals.n! * GAS_CONSTANT_R * vals.T!) / vals.V!;
        solvedFormula = 'P = (n · R · T) / V';
        substitution = `P = (${f(vals.n!)} mol · ${rText} · ${f(vals.T!)} K) / ${f(vals.V!)} L`;
        vals.P = baseResult;
        break;
      case 'V':
        baseResult = (vals.n! * GAS_CONSTANT_R * vals.T!) / vals.P!;
        solvedFormula = 'V = (n · R · T) / P';
        substitution = `V = (${f(vals.n!)} mol · ${rText} · ${f(vals.T!)} K) / ${f(vals.P!)} atm`;
        vals.V = baseResult;
        break;
      case 'n':
        baseResult = (vals.P! * vals.V!) / (GAS_CONSTANT_R * vals.T!);
        solvedFormula = 'n = (P · V) / (R · T)';
        substitution = `n = (${f(vals.P!)} atm · ${f(vals.V!)} L) / (${rText} · ${f(vals.T!)} K)`;
        vals.n = baseResult;
        break;
      case 'T':
        baseResult = (vals.P! * vals.V!) / (vals.n! * GAS_CONSTANT_R);
        solvedFormula = 'T = (P · V) / (n · R)';
        substitution = `T = (${f(vals.P!)} atm · ${f(vals.V!)} L) / (${f(vals.n!)} mol · ${rText})`;
        vals.T = baseResult;
        break;
    }

    const targetSpec = specs.find((s) => s.key === unknown)!;
    const targetUnit = inputs[unknown].unit;
    const finalValue = this.converter.fromBase(baseResult, targetUnit, targetSpec.qty);
    const baseUnitSymbol = this.converter.getSymbol(this.converter.getBaseUnit(targetSpec.qty));
    const targetUnitSymbol = this.converter.getSymbol(targetUnit);

    return {
      ok: true,
      unknownKey: unknown,
      unknownLabel: targetSpec.label,
      resultValue: finalValue,
      resultBaseValue: baseResult,
      resultUnit: targetUnit,
      steps: {
        convertedData: converted,
        originalFormula: 'P · V = n · R · T',
        solvedFormula,
        substitution,
        baseResultDisplay: `${unknown} = ${f(baseResult)} ${baseUnitSymbol}`,
        finalResultDisplay: `${unknown} = ${f(finalValue)} ${targetUnitSymbol}`,
        extraNotes: [
          `Constante utilizada: R = ${GAS_CONSTANT_R.toFixed(6)} L·atm/(mol·K)`,
          `Volumen molar en este estado: Vₘ = ${f(vals.V! / vals.n!)} L/mol`,
        ],
      },
      simulation: {
        mode: 'single-state',
        constantNote: 'R = 0.08206 L·atm/(mol·K)',
        state1: {
          label: 'Estado Ideal',
          pressureAtm: vals.P!,
          volumeL: vals.V!,
          temperatureK: vals.T!,
          moles: vals.n!,
        },
      },
    };
  }

  solveVanDerWaals(
    unknown: VanDerWaalsUnknown,
    inputs: {
      P: VariableInputValue<PressureUnit>;
      V: VariableInputValue<VolumeUnit>;
      n: VariableInputValue<AmountUnit>;
      T: VariableInputValue<TemperatureUnit>;
      a: number | null;
      b: number | null;
      gasLabel?: string;
    }
  ): CalculationResult {
    const errorFields: string[] = [];
    let firstError: string | undefined;

    if (inputs.a === null || !Number.isFinite(inputs.a) || inputs.a < 0) {
      firstError = 'La constante a de Van der Waals debe ser un número mayor o igual a 0.';
      errorFields.push('a');
    }
    if (inputs.b === null || !Number.isFinite(inputs.b) || inputs.b < 0) {
      if (!firstError) {
        firstError = 'La constante b de Van der Waals debe ser un número mayor o igual a 0.';
      }
      errorFields.push('b');
    }

    const converted: ConvertedDatum[] = [];
    const vals: Partial<Record<VanDerWaalsUnknown, number>> = {};

    const specs: { key: VanDerWaalsUnknown; qty: PhysicalQuantity; label: string }[] = [
      { key: 'P', qty: 'pressure', label: 'Presión real (P)' },
      { key: 'V', qty: 'volume', label: 'Volumen real (V)' },
      { key: 'n', qty: 'amount', label: 'Moles (n)' },
      { key: 'T', qty: 'temperature', label: 'Temperatura (T)' },
    ];

    for (const spec of specs) {
      if (spec.key === unknown) continue;
      const check = this.validateAndConvert(spec.key, inputs[spec.key], spec.qty, spec.label);
      if (!check.ok) {
        if (!firstError) firstError = check.error;
        errorFields.push(check.errorField);
        continue;
      }
      vals[spec.key] = check.baseValue;
      converted.push(check.datum);
    }

    if (errorFields.length > 0) {
      const extra =
        errorFields.length > 1
          ? ` (y ${errorFields.length - 1} ${errorFields.length - 1 === 1 ? 'campo más' : 'campos más'} por completar)`
          : '';
      return {
        ok: false,
        error: `${firstError}${extra}`,
        errorField: errorFields[0],
        errorFields,
      };
    }

    const a = inputs.a!;
    const b = inputs.b!;

    let baseResult = 0;
    let idealBaseResult = 0;
    let solvedFormula = '';
    let substitution = '';
    let iterationsUsed: number | undefined;
    const extraNotes: string[] = [];
    const f = (n: number, decimals = 4) => this.converter.formatNumber(n, decimals);

    if (inputs.gasLabel) {
      extraNotes.push(`Gas seleccionado: ${inputs.gasLabel} (a = ${f(a)} L²·atm/mol², b = ${f(b)} L/mol).`);
    } else {
      extraNotes.push(`Constantes aplicadas: a = ${f(a)} L²·atm/mol², b = ${f(b)} L/mol.`);
    }

    switch (unknown) {
      case 'P': {
        const excludedVol = vals.n! * b;
        if (vals.V! <= excludedVol) {
          return {
            ok: false,
            error: `El volumen (${f(vals.V!)} L) debe ser estrictamente mayor al covolumen molecular n·b (${f(excludedVol)} L).`,
            errorField: 'V',
            errorFields: ['V'],
          };
        }
        const repulsiveTerm = (vals.n! * GAS_CONSTANT_R * vals.T!) / (vals.V! - excludedVol);
        const attractiveTerm = (a * vals.n! * vals.n!) / (vals.V! * vals.V!);
        baseResult = repulsiveTerm - attractiveTerm;
        if (baseResult <= 0) {
          return {
            ok: false,
            error:
              'La presión calculada resulta menor o igual a 0 atm bajo estas condiciones (el gas se encuentra en región inestable o condensada según Van der Waals).',
          };
        }
        idealBaseResult = (vals.n! * GAS_CONSTANT_R * vals.T!) / vals.V!;
        solvedFormula = 'P = [n·R·T / (V - n·b)] - [a·n² / V²]';
        substitution = `P = [(${f(vals.n!)}·0.08206·${f(vals.T!)}) / (${f(vals.V!)} - ${f(excludedVol)})] - [${f(a)}·${f(vals.n!)}² / ${f(vals.V!)}²] = ${f(repulsiveTerm)} - ${f(attractiveTerm)}`;
        vals.P = baseResult;
        break;
      }

      case 'T': {
        const excludedVol = vals.n! * b;
        if (vals.V! <= excludedVol) {
          return {
            ok: false,
            error: `El volumen (${f(vals.V!)} L) debe ser estrictamente mayor al covolumen molecular n·b (${f(excludedVol)} L).`,
            errorField: 'V',
            errorFields: ['V'],
          };
        }
        const pressureCorrection = (a * vals.n! * vals.n!) / (vals.V! * vals.V!);
        baseResult = ((vals.P! + pressureCorrection) * (vals.V! - excludedVol)) / (vals.n! * GAS_CONSTANT_R);
        idealBaseResult = (vals.P! * vals.V!) / (vals.n! * GAS_CONSTANT_R);
        solvedFormula = 'T = [(P + a·n²/V²) · (V - n·b)] / (n · R)';
        substitution = `T = [(${f(vals.P!)} + ${f(pressureCorrection)}) · (${f(vals.V!)} - ${f(excludedVol)})] / (${f(vals.n!)} · 0.08206)`;
        vals.T = baseResult;
        break;
      }

      case 'V': {
        const solvedV = this.solveVolumeNewtonRaphson(vals.P!, vals.n!, vals.T!, a, b);
        if (!solvedV.ok) {
          return { ok: false, error: solvedV.error };
        }
        baseResult = solvedV.volumeL!;
        iterationsUsed = solvedV.iterations;
        idealBaseResult = (vals.n! * GAS_CONSTANT_R * vals.T!) / vals.P!;
        solvedFormula = 'f(V) = (P + a·n²/V²)(V - n·b) - n·R·T = 0  [Método Newton-Raphson]';
        substitution = `Semilla inicial V₀ = ${f(solvedV.initialGuess!)} L → Convergencia en ${solvedV.iterations} iteraciones con |f(V)| < 10⁻¹⁰`;
        extraNotes.push(
          `Resolución numérica por Newton-Raphson: V₀ = ${f(solvedV.initialGuess!)} L → V = ${f(baseResult)} L (${solvedV.iterations} iteraciones, covolumen n·b = ${f(vals.n! * b)} L).`
        );
        vals.V = baseResult;
        break;
      }

      case 'n': {
        const solvedN = this.solveMolesNewtonRaphson(vals.P!, vals.V!, vals.T!, a, b);
        if (!solvedN.ok) {
          return { ok: false, error: solvedN.error };
        }
        baseResult = solvedN.moles!;
        iterationsUsed = solvedN.iterations;
        idealBaseResult = (vals.P! * vals.V!) / (GAS_CONSTANT_R * vals.T!);
        solvedFormula = 'g(n) = (P + a·n²/V²)(V - n·b) - n·R·T = 0  [Método Newton-Raphson]';
        substitution = `Semilla inicial n₀ = ${f(solvedN.initialGuess!)} mol → Convergencia en ${solvedN.iterations} iteraciones con |g(n)| < 10⁻¹⁰`;
        extraNotes.push(
          `Resolución numérica por Newton-Raphson: n₀ = ${f(solvedN.initialGuess!)} mol → n = ${f(baseResult)} mol (${solvedN.iterations} iteraciones).`
        );
        vals.n = baseResult;
        break;
      }
    }

    const targetSpec = specs.find((s) => s.key === unknown)!;
    const targetUnit = inputs[unknown].unit;
    const finalValue = this.converter.fromBase(baseResult, targetUnit, targetSpec.qty);
    const idealFinalValue = this.converter.fromBase(idealBaseResult, targetUnit, targetSpec.qty);
    const baseUnitSymbol = this.converter.getSymbol(this.converter.getBaseUnit(targetSpec.qty));
    const targetUnitSymbol = this.converter.getSymbol(targetUnit);

    const compressibilityZ = (vals.P! * vals.V!) / (vals.n! * GAS_CONSTANT_R * vals.T!);
    const percentDeviation =
      idealBaseResult !== 0 ? ((baseResult - idealBaseResult) / Math.abs(idealBaseResult)) * 100 : 0;

    let dominantEffect: RealGasComparison['dominantEffect'] = 'ideal';
    if (compressibilityZ < 0.995) {
      dominantEffect = 'atractivas';
    } else if (compressibilityZ > 1.005) {
      dominantEffect = 'repulsivas';
    }

    extraNotes.push(
      `Factor de compresibilidad Z = PV/(nRT) = ${f(compressibilityZ, 4)} (Gas ideal: ${f(idealFinalValue)} ${targetUnitSymbol}, desviación: ${percentDeviation >= 0 ? '+' : ''}${f(percentDeviation, 2)}%).`
    );

    return {
      ok: true,
      unknownKey: unknown,
      unknownLabel: targetSpec.label,
      resultValue: finalValue,
      resultBaseValue: baseResult,
      resultUnit: targetUnit,
      steps: {
        convertedData: converted,
        originalFormula: '(P + a·n²/V²)(V - n·b) = n · R · T',
        solvedFormula,
        substitution,
        baseResultDisplay: `${unknown} = ${f(baseResult)} ${baseUnitSymbol}`,
        finalResultDisplay: `${unknown} = ${f(finalValue)} ${targetUnitSymbol}`,
        extraNotes,
      },
      simulation: {
        mode: 'real-gas',
        constantNote: `Gas real (Z = ${f(compressibilityZ, 3)})`,
        state1: {
          label: 'Gas Real',
          pressureAtm: vals.P!,
          volumeL: vals.V!,
          temperatureK: vals.T!,
          moles: vals.n!,
        },
        realGasComparison: {
          idealValueDisplay: `${f(idealFinalValue)} ${targetUnitSymbol}`,
          realValueDisplay: `${f(finalValue)} ${targetUnitSymbol}`,
          percentDeviation,
          compressibilityZ,
          dominantEffect,
          iterations: iterationsUsed,
        },
      },
    };
  }

  /**
   * Resuelve f(V) = (P + a*n^2/V^2)*(V - n*b) - n*R*T = 0 para V > n*b
   * mediante Newton-Raphson con salvaguarda de acotación (bisección híbrida)
   * garantizando convergencia a la raíz física en fase gaseosa.
   */
  private solveVolumeNewtonRaphson(
    P: number,
    n: number,
    T: number,
    a: number,
    b: number
  ): { ok: boolean; volumeL?: number; iterations?: number; initialGuess?: number; error?: string } {
    const nb = n * b;
    const nRT = n * GAS_CONSTANT_R * T;
    const idealV = nRT / P;

    if (a === 0 && b === 0) {
      return { ok: true, volumeL: idealV, iterations: 1, initialGuess: idealV };
    }

    const evalF = (v: number): number => (P + (a * n * n) / (v * v)) * (v - nb) - nRT;
    const evalDf = (v: number): number =>
      P - (a * n * n) / (v * v) + (2 * a * b * n * n * n) / (v * v * v);

    const minV = nb + Math.max(1e-9, nb * 1e-9);
    const initialGuess = Math.max(idealV + nb, nb * 1.5 + 0.05);
    let v = initialGuess;

    const tol = 1e-10;
    const maxIter = 100;

    // Intento directo por Newton-Raphson desde la semilla en fase vapor
    for (let i = 1; i <= maxIter; i++) {
      const fv = evalF(v);
      if (Math.abs(fv) < tol) {
        return { ok: true, volumeL: v, iterations: i, initialGuess };
      }
      const dfv = evalDf(v);
      if (Math.abs(dfv) < 1e-14) {
        break;
      }
      let nextV = v - fv / dfv;
      if (!Number.isFinite(nextV) || nextV <= minV) {
        nextV = (v + minV) / 2;
      }
      if (Math.abs(nextV - v) < tol * Math.max(1, Math.abs(nextV))) {
        if (Math.abs(evalF(nextV)) < 1e-6) {
          return { ok: true, volumeL: nextV, iterations: i, initialGuess };
        }
      }
      v = nextV;
    }

    // Respaldo garantizado por bisección en (nb, high)
    let low = minV;
    let high = Math.max(initialGuess * 2, nb + 1);
    while (evalF(high) < 0 && high < 1e12) {
      high *= 2;
    }
    if (evalF(high) < 0) {
      return { ok: false, error: 'No se pudo encontrar una raíz física válida para el volumen.' };
    }

    for (let i = 1; i <= 120; i++) {
      const mid = (low + high) / 2;
      const fMid = evalF(mid);
      if (Math.abs(fMid) < tol || (high - low) / 2 < tol) {
        return { ok: true, volumeL: mid, iterations: i, initialGuess };
      }
      if (fMid < 0) {
        low = mid;
      } else {
        high = mid;
      }
    }

    return { ok: true, volumeL: (low + high) / 2, iterations: 120, initialGuess };
  }

  /**
   * Resuelve g(n) = (P + a*n^2/V^2)*(V - n*b) - n*R*T = 0 para 0 < n < V/b
   * mediante Newton-Raphson con respaldo por bisección.
   */
  private solveMolesNewtonRaphson(
    P: number,
    V: number,
    T: number,
    a: number,
    b: number
  ): { ok: boolean; moles?: number; iterations?: number; initialGuess?: number; error?: string } {
    const RT = GAS_CONSTANT_R * T;
    const idealN = (P * V) / RT;

    if (a === 0 && b === 0) {
      return { ok: true, moles: idealN, iterations: 1, initialGuess: idealN };
    }

    const evalG = (n: number): number => (P + (a * n * n) / (V * V)) * (V - n * b) - n * RT;
    const evalDg = (n: number): number =>
      -P * b - RT + (2 * a * n) / V - (3 * a * b * n * n) / (V * V);

    const upperBound = b > 0 ? V / b : idealN * 100 + 100;
    const initialGuess = Math.min(idealN, upperBound * 0.85);
    let n = Math.max(initialGuess, 1e-8);

    const tol = 1e-10;
    const maxIter = 100;

    for (let i = 1; i <= maxIter; i++) {
      const gn = evalG(n);
      if (Math.abs(gn) < tol) {
        return { ok: true, moles: n, iterations: i, initialGuess };
      }
      const dgn = evalDg(n);
      if (Math.abs(dgn) < 1e-14) {
        break;
      }
      let nextN = n - gn / dgn;
      if (!Number.isFinite(nextN) || nextN <= 0 || nextN >= upperBound) {
        break;
      }
      if (Math.abs(nextN - n) < tol * Math.max(1, Math.abs(nextN))) {
        if (Math.abs(evalG(nextN)) < 1e-6) {
          return { ok: true, moles: nextN, iterations: i, initialGuess };
        }
      }
      n = nextN;
    }

    // Respaldo garantizado por bisección en (0, upperBound): g(0) = PV > 0, g(V/b) = -(V/b)RT < 0
    let low = 1e-12;
    let high = b > 0 ? upperBound * (1 - 1e-12) : Math.max(idealN * 4, 1);
    while (b === 0 && evalG(high) > 0 && high < 1e12) {
      high *= 2;
    }
    if (evalG(high) > 0) {
      return { ok: false, error: 'No se pudo determinar una cantidad física válida de moles.' };
    }

    for (let i = 1; i <= 120; i++) {
      const mid = (low + high) / 2;
      const gMid = evalG(mid);
      if (Math.abs(gMid) < tol || (high - low) / 2 < tol) {
        return { ok: true, moles: mid, iterations: i, initialGuess };
      }
      if (gMid > 0) {
        low = mid;
      } else {
        high = mid;
      }
    }

    return { ok: true, moles: (low + high) / 2, iterations: 120, initialGuess };
  }

  private validateAndConvert(
    key: string,
    input: VariableInputValue,
    quantity: PhysicalQuantity,
    label: string
  ): { ok: true; baseValue: number; datum: ConvertedDatum } | { ok: false; error: string; errorField: string } {
    if (input.value === null || input.value === undefined || !Number.isFinite(input.value)) {
      return { ok: false, error: `Ingresa un valor numérico válido para ${label}.`, errorField: key };
    }

    const baseValue = this.converter.toBase(input.value, input.unit, quantity);
    const baseUnit = this.converter.getBaseUnit(quantity);

    if (quantity === 'temperature') {
      if (baseValue <= 0) {
        return {
          ok: false,
          error: `${label} equivale a ${this.converter.formatNumber(baseValue, 2)} K. La temperatura absoluta debe ser mayor a 0 K (>-273.15 °C).`,
          errorField: key,
        };
      }
    } else if (baseValue <= 0) {
      return {
        ok: false,
        error: `${label} debe ser estrictamente mayor que cero.`,
        errorField: key,
      };
    }

    const f = (n: number) => this.converter.formatNumber(n);
    const origSymbol = this.converter.getSymbol(input.unit);
    const baseSymbol = this.converter.getSymbol(baseUnit);

    return {
      ok: true,
      baseValue,
      datum: {
        variable: key,
        originalDisplay: `${f(input.value)} ${origSymbol}`,
        convertedDisplay: `${f(baseValue)} ${baseSymbol}`,
        wasConverted: input.unit !== baseUnit,
      },
    };
  }
}
