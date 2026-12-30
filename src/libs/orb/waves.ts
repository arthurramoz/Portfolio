import { rotate, SPHERE_RADIUS, type Rotation, type Vector } from './geometry';

const SPEED = 0.022;
const HALF_WIDTH = 0.22;
const DECAY = 0.983;
const MIN_AMPLITUDE = 0.4;
const MAX_ANGLE = Math.PI * 0.88;
const MAX_WAVES = 5;

export interface Wave {
  origin: Vector;
  angle: number;
  amplitude: number;
}

/** Onda no quadro atual: origem rotacionada e faixa que ela ocupa. */
export interface WaveFrame {
  origin: Vector;
  cosBack: number;
  cosFront: number;
  amplitude: number;
}

export const addWave = (waves: Wave[], origin: Vector, amplitude: number) =>
  [...waves, { origin, angle: 0, amplitude }].slice(-MAX_WAVES);

export const advanceWaves = (waves: Wave[]) =>
  waves
    .map(wave => ({
      ...wave,
      angle: wave.angle + SPEED,
      amplitude: wave.amplitude * DECAY,
    }))
    .filter(wave => wave.amplitude > MIN_AMPLITUDE && wave.angle < MAX_ANGLE);

export const toWaveFrames = (waves: Wave[], rotation: Rotation): WaveFrame[] =>
  waves.map(({ origin, angle, amplitude }) => ({
    origin: rotate(origin, rotation),
    cosBack: Math.cos(Math.max(0, angle - HALF_WIDTH)),
    cosFront: Math.cos(angle + HALF_WIDTH),
    amplitude,
  }));

/** Afasta o ponto do centro conforme as ondas que passam por ele. */
export const displace = (point: Vector, waves: WaveFrame[]): Vector => {
  let push = 0;

  waves.forEach(({ origin, cosBack, cosFront, amplitude }) => {
    const dot =
      (point.x * origin.x + point.y * origin.y + point.z * origin.z) /
      (SPHERE_RADIUS * SPHERE_RADIUS);

    if (dot > cosFront && dot < cosBack) {
      const position = (dot - cosFront) / (cosBack - cosFront);
      push += amplitude * Math.sin(position * Math.PI);
    }
  });

  if (push === 0) return point;

  const factor = 1 + push / (Math.hypot(point.x, point.y, point.z) || 1);
  return { x: point.x * factor, y: point.y * factor, z: point.z * factor };
};
