import { clamp } from '@/libs/easing';

const GRAVITY = 2600;
const STEP = 1 / 120;
const MAX_STEPS = 6;
const WALL_BOUNCE = 0.45;
const BALL_BOUNCE = 0.3;
const SOFT_IMPACT = 90;
const FLOOR_FRICTION = 0.985;
const REST_DRIFT = 1;
const REST_STEPS = 45;
const HOLD_SECONDS = 0.05;
const MAX_THROW = 2600;
const FILL = 0.46;
const MAX_RADIUS = 96;
const LEVEL_SCALE: Record<number, number> = { 1: 0.5, 2: 0.62, 3: 0.8, 4: 1 };

export interface PitBall {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  inside: boolean;
}

export const getBallRadii = (
  levels: number[],
  width: number,
  height: number,
) => {
  const scales = levels.map(level => LEVEL_SCALE[level] ?? 1);
  const area = scales.reduce((total, scale) => total + scale ** 2, 0);
  const largest = Math.min(
    MAX_RADIUS,
    Math.sqrt((width * height * FILL) / (Math.PI * area)),
  );
  return scales.map(scale => scale * largest);
};

const spread = (index: number) => (index * 0.618034 + 0.31) % 1;

const spawn = (radii: number[], width: number): PitBall[] =>
  radii.map((radius, index) => ({
    x: radius + spread(index) * (width - radius * 2),
    y: -radius - index * radius * 0.9,
    vx: (spread(index + 7) - 0.5) * 500,
    vy: 0,
    radius,
    inside: false,
  }));

const bounce = (speed: number) =>
  Math.abs(speed) < SOFT_IMPACT ? 0 : -speed * WALL_BOUNCE;

const collideWithWalls = (ball: PitBall, width: number, height: number) => {
  const { radius } = ball;
  if (ball.x < radius || ball.x > width - radius) {
    ball.x = clamp(ball.x, radius, width - radius);
    ball.vx = bounce(ball.vx);
  }
  if (ball.y > height - radius) {
    ball.y = height - radius;
    ball.vy = bounce(ball.vy);
    ball.vx *= FLOOR_FRICTION;
  }
  if (ball.y >= radius) ball.inside = true;
  if (ball.inside && ball.y < radius) {
    ball.y = radius;
    ball.vy = bounce(ball.vy);
  }
};

const collide = (a: PitBall, b: PitBall, held: PitBall | null) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const reach = a.radius + b.radius;
  const distance = Math.hypot(dx, dy) || 0.01;
  if (distance >= reach) return;

  const massA = a === held ? Infinity : a.radius ** 2;
  const massB = b === held ? Infinity : b.radius ** 2;
  const inverseA = 1 / massA;
  const inverseB = 1 / massB;
  const total = inverseA + inverseB;
  const nx = dx / distance;
  const ny = dy / distance;

  const overlap = ((reach - distance) * 0.8) / total;
  a.x -= nx * overlap * inverseA;
  a.y -= ny * overlap * inverseA;
  b.x += nx * overlap * inverseB;
  b.y += ny * overlap * inverseB;

  const approach = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
  if (approach >= 0) return;
  const elasticity = approach < -SOFT_IMPACT ? BALL_BOUNCE : 0;
  const impulse = (-(1 + elasticity) * approach) / total;
  a.vx -= nx * impulse * inverseA;
  a.vy -= ny * impulse * inverseA;
  b.vx += nx * impulse * inverseB;
  b.vy += ny * impulse * inverseB;
};

export const createPit = (radii: number[], width: number, height: number) => {
  const balls = spawn(radii, width);
  let held: PitBall | null = null;
  let hold = { x: 0, y: 0 };
  let pending = 0;
  let steps = 0;
  let resting = false;
  let snapshot = balls.map(({ x, y }) => ({ x, y }));

  const checkRest = () => {
    steps += 1;
    if (steps % REST_STEPS !== 0) return;
    const drift = Math.max(
      ...balls.map((ball, index) =>
        Math.hypot(ball.x - snapshot[index].x, ball.y - snapshot[index].y),
      ),
    );
    resting = !held && drift < REST_DRIFT;
    snapshot = balls.map(({ x, y }) => ({ x, y }));
  };

  const advance = () => {
    balls.forEach(ball => {
      if (ball === held) {
        ball.vx = clamp(
          (hold.x - ball.x) / HOLD_SECONDS,
          -MAX_THROW,
          MAX_THROW,
        );
        ball.vy = clamp(
          (hold.y - ball.y) / HOLD_SECONDS,
          -MAX_THROW,
          MAX_THROW,
        );
      } else {
        ball.vy += GRAVITY * STEP;
      }
      ball.x += ball.vx * STEP;
      ball.y += ball.vy * STEP;
    });
    balls.forEach((ball, index) => {
      for (let other = index + 1; other < balls.length; other += 1) {
        collide(ball, balls[other], held);
      }
    });

    balls.forEach(ball => {
      collideWithWalls(ball, width, height);
      ball.vx *= 0.999;
    });
    checkRest();
  };

  return {
    balls,
    get resting() {
      return resting;
    },
    step: (elapsed: number) => {
      pending = Math.min(pending + elapsed / 1000, STEP * MAX_STEPS);
      while (pending >= STEP) {
        advance();
        pending -= STEP;
      }
    },
    grab: (index: number, x: number, y: number) => {
      held = balls[index] ?? null;
      hold = { x, y };
      resting = false;
    },
    drag: (x: number, y: number) => {
      hold = { x, y };
    },
    release: () => {
      held = null;
      resting = false;
    },
  };
};

export type Pit = ReturnType<typeof createPit>;
