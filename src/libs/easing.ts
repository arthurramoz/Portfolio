export const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export const lerp = (from: number, to: number, amount: number) =>
  from + (to - from) * amount;

export const cubicInOut = (t: number) =>
  t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;

export const cubicIn = (t: number) => t ** 3;

export const quartOut = (t: number) => 1 - (1 - t) ** 4;

export const backOut =
  (overshoot: number) =>
  (t: number): number =>
    1 + (overshoot + 1) * (t - 1) ** 3 + overshoot * (t - 1) ** 2;

export const smoothTowards = (
  current: number,
  target: number,
  elapsed: number,
  seconds: number,
) => {
  const next = lerp(current, target, 1 - Math.exp(-elapsed / (seconds * 1000)));
  return Math.abs(target - next) < 0.00005 ? target : next;
};
