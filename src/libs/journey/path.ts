import { clamp, cubicIn, lerp } from '@/libs/easing';

export interface JourneyMoment {
  drop: number;
  step: number;
  flood: number;
}

export interface JourneyStage {
  width: number;
  height: number;
  ground: number;
  rise: number;
  stepWidth: number;
  dot: { x: number; y: number; radius: number };
}

const HOP_LENGTH = 48;
const DROP = { start: 12, length: 42 };
const HOPS_START = 58;
const REST = 14;
const FLOOD_LENGTH = 62;
const BOUNCE = 0.24;
const SQUASH = 0.28;

export const OVERLAP = 60;

const hopsEnd = (steps: number) => HOPS_START + (steps - 1) * HOP_LENGTH;

export const getJourneyLength = (steps: number) =>
  hopsEnd(steps) + REST + FLOOD_LENGTH + OVERLAP;

export const getJourneyMoment = (
  progress: number,
  steps: number,
): JourneyMoment => {
  const at = progress * getJourneyLength(steps);

  return {
    drop: clamp((at - DROP.start) / DROP.length),
    step: clamp((at - HOPS_START) / HOP_LENGTH, 0, steps - 1),
    flood: cubicIn(clamp((at - hopsEnd(steps) - REST) / FLOOD_LENGTH)),
  };
};

export const getActiveStep = ({ drop, step }: JourneyMoment) =>
  drop > 0.9 ? Math.round(step) : -1;

const getSquash = (step: number, steps: number) => {
  const phase = step % 1;
  const contact = Math.max(0, 1 - Math.min(phase, 1 - phase) * 9);
  return contact * (step > 0 && step < steps - 1 ? 1 : 0.4) * SQUASH;
};

export const getBall = (
  { drop, step }: JourneyMoment,
  steps: number,
  stage: JourneyStage,
) => {
  const { width, height, ground, dot } = stage;
  const radius = Math.min(width, height) * 0.045;
  const phase = step % 1;
  const squash = drop === 1 ? getSquash(step, steps) : 0;
  const lift = 4 * phase * (1 - phase) * height * BOUNCE;
  const landing = ground - radius * (1 - squash) - lift;

  return {
    x: lerp(dot.x, width * 0.4, drop),
    y: lerp(dot.y, landing, drop * drop),
    radius,
    scale: lerp(dot.radius, radius, drop) / radius,
    squash,
  };
};

export const getWorldOffset = (
  { drop, step }: JourneyMoment,
  { width, height, rise, stepWidth }: JourneyStage,
) => ({
  x: width * 0.4 - stepWidth * (step + 0.5),
  y: step * rise + (1 - clamp(drop * 1.6)) * height * 0.6,
});

export const getFloodRadius = (
  x: number,
  y: number,
  { width, height }: JourneyStage,
  amount: number,
) =>
  Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) * 1.02 * amount;
