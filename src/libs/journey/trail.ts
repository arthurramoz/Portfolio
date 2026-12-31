import { clamp } from '@/libs/easing';

const LIFT = 1.2;
const LANDING = 0.9;
const SQUASH_SPAN = 0.12;

export interface TrailBall {
  x: number;
  y: number;
  squash: number;
  active: number;
}

const pulse = (t: number) => Math.sin(Math.PI * clamp(t));

const fall = (t: number) => (1 + LIFT) * t ** 2 - LIFT * t;

export const getTrailBall = (
  line: number,
  stops: number[],
  sway: number,
): TrailBall => {
  const last = stops.length - 1;
  const next = stops.findIndex(stop => stop > line);
  if (next === 0) return { x: 0, y: stops[0], squash: 0, active: 0 };
  if (next === -1) return { x: 0, y: stops[last], squash: 0, active: last };

  const from = next - 1;
  const gap = stops[next] - stops[from];
  const t = (line - stops[from]) / gap;
  const side = from % 2 === 0 ? 1 : -1;

  return {
    x: pulse(t) * sway * side,
    y: stops[from] + fall(t) * gap,
    squash:
      0.3 * pulse(t / SQUASH_SPAN) +
      0.22 * pulse((t - 1 + SQUASH_SPAN) / SQUASH_SPAN),
    active: t > LANDING ? next : from,
  };
};
