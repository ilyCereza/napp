import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { GasVisualState, SimulationData } from '../../models/gas-laws.model';
import { UnitConverterService } from '../../services/unit-converter.service';

interface ParticleSpec {
  id: number;
  cx: number;
  cyFraction: number;
  delayMs: number;
  dx: number;
  dy: number;
}

const BASE_PARTICLES: readonly ParticleSpec[] = [
  { id: 1, cx: 46, cyFraction: 0.2, delayMs: 0, dx: 6, dy: -5 },
  { id: 2, cx: 80, cyFraction: 0.35, delayMs: 220, dx: -7, dy: 6 },
  { id: 3, cx: 118, cyFraction: 0.25, delayMs: 410, dx: 5, dy: 7 },
  { id: 4, cx: 148, cyFraction: 0.45, delayMs: 130, dx: -6, dy: -5 },
  { id: 5, cx: 60, cyFraction: 0.65, delayMs: 320, dx: 7, dy: -6 },
  { id: 6, cx: 98, cyFraction: 0.72, delayMs: 90, dx: -5, dy: 5 },
  { id: 7, cx: 136, cyFraction: 0.78, delayMs: 510, dx: 6, dy: -7 },
  { id: 8, cx: 70, cyFraction: 0.86, delayMs: 260, dx: -6, dy: -4 },
  { id: 9, cx: 112, cyFraction: 0.52, delayMs: 180, dx: 8, dy: 5 },
  { id: 10, cx: 44, cyFraction: 0.48, delayMs: 450, dx: 5, dy: 6 },
  { id: 11, cx: 152, cyFraction: 0.22, delayMs: 370, dx: -7, dy: 5 },
  { id: 12, cx: 92, cyFraction: 0.16, delayMs: 140, dx: 4, dy: 7 },
  { id: 13, cx: 126, cyFraction: 0.88, delayMs: 290, dx: -6, dy: -6 },
  { id: 14, cx: 56, cyFraction: 0.34, delayMs: 50, dx: 6, dy: 4 },
];

@Component({
  selector: 'app-gas-simulator',
  templateUrl: './gas-simulator.component.html',
  styleUrls: ['./gas-simulator.component.scss'],
  imports: [],
  host: { class: 'block w-full' },
})
export class GasSimulatorComponent {
  readonly converter = inject(UnitConverterService);
  readonly simulation = input.required<SimulationData>();

  readonly activeStateIndex = signal<1 | 2>(2);

  constructor() {
    effect(() => {
      const sim = this.simulation();
      this.activeStateIndex.set(sim.state2 ? 2 : 1);
    });
  }

  readonly currentState = computed<GasVisualState>(() => {
    const sim = this.simulation();
    if (sim.state2 && this.activeStateIndex() === 2) {
      return sim.state2;
    }
    return sim.state1;
  });

  /** Altura ocupada por el gas dentro del cilindro SVG (entre 34 y 132 px) */
  readonly chamberHeight = computed<number>(() => {
    const sim = this.simulation();
    const cur = this.currentState();

    if (sim.state2) {
      const maxVol = Math.max(sim.state1.volumeL, sim.state2.volumeL, 0.001);
      const ratio = cur.volumeL / maxVol;
      return Math.round(36 + Math.min(1, Math.max(0.12, ratio)) * 92);
    }

    // Para un solo estado usamos una escala logarítmica suave
    const norm = Math.min(1, Math.max(0.18, Math.log10(cur.volumeL + 1) / 2.2));
    return Math.round(38 + norm * 88);
  });

  /** Coordenada Y superior del gas (piso del cilindro está en y = 176) */
  readonly pistonBottomY = computed<number>(() => 176 - this.chamberHeight());

  /** Altura del vástago del pistón */
  readonly pistonRodHeight = computed<number>(() => Math.max(10, this.pistonBottomY() - 16));

  /** Ángulo de la aguja del manómetro (-65° a +65°) */
  readonly gaugeAngleDeg = computed<number>(() => {
    const sim = this.simulation();
    const cur = this.currentState();
    const refMax = sim.state2
      ? Math.max(sim.state1.pressureAtm, sim.state2.pressureAtm, 1) * 1.2
      : Math.max(cur.pressureAtm * 1.35, 2);
    const ratio = Math.min(1, Math.max(0.05, cur.pressureAtm / refMax));
    return Math.round(-65 + ratio * 130);
  });

  /** Altura de la columna del termómetro (10 a 78 px) */
  readonly thermometerHeight = computed<number>(() => {
    const tempK = this.currentState().temperatureK;
    const norm = Math.min(1, Math.max(0.08, (tempK - 50) / 700));
    return Math.round(12 + norm * 66);
  });

  /** Color térmico para partículas, gas y termómetro */
  readonly thermalColor = computed<string>(() => {
    const t = this.currentState().temperatureK;
    if (t < 260) return '#38bdf8'; // Frío (azul claro)
    if (t < 340) return '#22d3ee'; // Templado (cyan primary)
    if (t < 460) return '#fbbf24'; // Tibio (amber accent)
    return '#fb7185'; // Caliente (coral/rojo)
  });

  /** Etiqueta térmica descriptiva */
  readonly thermalLabel = computed<string>(() => {
    const t = this.currentState().temperatureK;
    if (t < 260) return 'Baja energía cinética';
    if (t < 340) return 'Energía cinética moderada';
    if (t < 460) return 'Alta energía cinética';
    return 'Muy alta energía cinética';
  });

  /** Duración de vibración en segundos (menor = más rápido) */
  readonly particleSpeedSec = computed<number>(() => {
    const t = this.currentState().temperatureK;
    const speed = 2.6 - Math.min(1.95, Math.max(0, (t - 150) / 280));
    return Number(speed.toFixed(2));
  });

  /** Cantidad visible de partículas según moles (6 a 14) */
  readonly visibleParticles = computed(() => {
    const moles = this.currentState().moles;
    const count = Math.min(BASE_PARTICLES.length, Math.max(6, Math.round(5 + moles * 2.5)));
    const topY = this.pistonBottomY() + 10;
    const usableHeight = Math.max(18, this.chamberHeight() - 18);

    return BASE_PARTICLES.slice(0, count).map((p) => ({
      ...p,
      cy: Math.round(topY + p.cyFraction * usableHeight),
    }));
  });

  /** Posición porcentual del marcador de Z en la barra de compresibilidad (0 a 100%) */
  readonly compressibilityMarkerPct = computed<number>(() => {
    const z = this.simulation().realGasComparison?.compressibilityZ ?? 1;
    // Rango visual: Z = 0.4 -> 0%, Z = 1.0 -> 50%, Z = 1.6 -> 100%
    const pct = ((z - 0.4) / 1.2) * 100;
    return Math.min(96, Math.max(4, Math.round(pct)));
  });

  selectState(idx: 1 | 2): void {
    this.activeStateIndex.set(idx);
  }

  toggleState(): void {
    if (!this.simulation().state2) return;
    this.activeStateIndex.update((v) => (v === 1 ? 2 : 1));
  }

  formatVal(val: number, decimals = 3): string {
    return this.converter.formatNumber(val, decimals);
  }
}
