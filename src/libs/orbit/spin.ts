const DRIFT = 0.0042;
const FRICTION = 0.95;
const FRAME = 16.7;
const LONGEST_FRAME = 50;
const DRAG_THRESHOLD = 8;

export const createSpin = () => {
  let angle = 0;
  let velocity = 0;
  let lastX: number | null = null;
  let dragged = 0;
  let paused = false;

  return {
    get angle() {
      return angle;
    },
    get wasDragged() {
      return dragged >= DRAG_THRESHOLD;
    },
    advance: (elapsed: number) => {
      const frames = Math.min(LONGEST_FRAME, elapsed) / FRAME;
      if (!paused && lastX === null) angle -= DRIFT * frames;
      angle += velocity * frames;
      velocity *= FRICTION ** frames;
    },
    grab: (x: number) => {
      lastX = x;
      dragged = 0;
    },
    drag: (x: number, radius: number) => {
      if (lastX === null) return;
      const distance = x - lastX;
      lastX = x;
      dragged += Math.abs(distance);
      velocity = (distance / radius) * 0.9;
      angle += (distance / radius) * 0.3;
    },
    release: () => {
      lastX = null;
    },
    pause: (value: boolean) => {
      paused = value;
    },
    face: (index: number, count: number) => {
      const turn = Math.PI * 2;
      const target = -(index / count) * turn;
      angle = target + Math.round((angle - target) / turn) * turn;
      velocity = 0;
    },
  };
};

export type Spin = ReturnType<typeof createSpin>;
