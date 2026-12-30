import {
  createParticles,
  rotate,
  screenToSphere,
  SPHERE_RADIUS,
  toRotation,
  type Vector,
} from './geometry';
import {
  addWave,
  advanceWaves,
  displace,
  toWaveFrames,
  type Wave,
} from './waves';

const DOT_SIZE = 1.5;
const PERSPECTIVE = 400;
const IDLE_SPEED = 0.00004;
const DRAG = 0.0002;
const MAX_DRAG_SPEED = 80;
const FRICTION = 0.98;
/** Camadas de profundidade: cada uma é desenhada com uma opacidade. */
const LAYERS = 8;

const WAVE_ENTER = 26;
const WAVE_MOVE = 10;
const WAVE_LEAVE = 18;
const WAVE_INTERVAL = 380;

interface Point {
  x: number;
  y: number;
}

/**
 * Esfera de pontos do hero. Gira sozinha, acompanha o arrasto do mouse e forma
 * ondas por onde ele passa. Devolve a função que encerra tudo.
 */
export const createOrb = (canvas: HTMLCanvasElement, color: string) => {
  const context = canvas.getContext('2d');
  if (!context) return () => undefined;

  const particles = createParticles();
  const angle = { x: 0.3, y: 0 };
  const velocity = { x: 0, y: 0 };
  let waves: Wave[] = [];
  let mouse: Point | null = null;
  let drag: Point = { x: 0, y: 0 };
  let inside = false;
  let lastWave = 0;
  let frame = 0;

  const center = () => ({
    x: canvas.clientWidth * 0.76,
    y: canvas.clientHeight * 0.52,
  });

  const spawnWave = (dx: number, dy: number, amplitude: number) => {
    const origin = screenToSphere(dx, dy, toRotation(angle.x, angle.y));
    waves = addWave(waves, origin, amplitude);
  };

  const resize = () => {
    const parent = canvas.parentElement;
    if (!parent) return;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = parent.clientWidth * ratio;
    canvas.height = parent.clientHeight * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };

  const handleMove = (event: MouseEvent) => {
    const rect = canvas.getBoundingClientRect();
    const next = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    const { x, y } = center();
    const dx = next.x - x;
    const dy = next.y - y;
    const isInside = Math.hypot(dx, dy) < SPHERE_RADIUS;

    if (mouse && isInside) {
      drag = { x: drag.x + next.x - mouse.x, y: drag.y + next.y - mouse.y };
    }

    const now = performance.now();
    if (isInside && !inside) {
      spawnWave(dx, dy, WAVE_ENTER);
    } else if (isInside && now - lastWave > WAVE_INTERVAL) {
      lastWave = now;
      spawnWave(dx, dy, WAVE_MOVE);
    }

    mouse = next;
    inside = isInside;
  };

  const handleLeave = () => {
    if (inside && mouse) {
      const { x, y } = center();
      spawnWave(mouse.x - x, mouse.y - y, WAVE_LEAVE);
    }
    inside = false;
    mouse = null;
    drag = { x: 0, y: 0 };
  };

  const spin = () => {
    const speed = Math.hypot(drag.x, drag.y);
    if (speed > 0.5) {
      const force = (Math.min(speed, MAX_DRAG_SPEED) * DRAG) / speed;
      velocity.y += drag.x * force;
      velocity.x += drag.y * force;
    }
    drag = { x: 0, y: 0 };

    velocity.x *= FRICTION;
    velocity.y *= FRICTION;
    angle.x += velocity.x;
    angle.y += IDLE_SPEED + velocity.y;
  };

  const drawLayer = (points: Vector[], layer: number) => {
    const { x, y } = center();
    context.globalAlpha = 0.08 + ((layer + 0.5) / LAYERS) * 0.85;
    context.beginPath();
    points.forEach(point => {
      const scale = PERSPECTIVE / (PERSPECTIVE + point.z);
      const px = x + point.x * scale;
      const py = y + point.y * scale;
      const size = DOT_SIZE * scale;
      context.moveTo(px + size, py);
      context.arc(px, py, size, 0, Math.PI * 2);
    });
    context.fill();
  };

  const draw = () => {
    spin();
    const rotation = toRotation(angle.x, angle.y);
    const waveFrames = toWaveFrames(waves, rotation);
    waves = advanceWaves(waves);

    const layers: Vector[][] = Array.from({ length: LAYERS }, () => []);
    particles.forEach(particle => {
      const point = displace(rotate(particle, rotation), waveFrames);
      const nearness = 1 - (point.z + SPHERE_RADIUS) / (2 * SPHERE_RADIUS);
      const layer = Math.floor(nearness * LAYERS);
      layers[Math.max(0, Math.min(layer, LAYERS - 1))].push(point);
    });

    context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    context.fillStyle = color;
    layers.forEach(drawLayer);

    frame = requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', handleMove);
  document.addEventListener('mouseleave', handleLeave);
  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
    window.removeEventListener('mousemove', handleMove);
    document.removeEventListener('mouseleave', handleLeave);
  };
};
