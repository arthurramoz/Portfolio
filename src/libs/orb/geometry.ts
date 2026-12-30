export const SPHERE_RADIUS = 200;

const PARTICLE_COUNT = 2500;

export interface Vector {
  x: number;
  y: number;
  z: number;
}

export interface Rotation {
  cosX: number;
  sinX: number;
  cosY: number;
  sinY: number;
}

export const toRotation = (x: number, y: number): Rotation => ({
  cosX: Math.cos(x),
  sinX: Math.sin(x),
  cosY: Math.cos(y),
  sinY: Math.sin(y),
});

export const rotate = (point: Vector, rotation: Rotation): Vector => {
  const { cosX, sinX, cosY, sinY } = rotation;
  const depth = point.x * sinY + point.z * cosY;

  return {
    x: point.x * cosY - point.z * sinY,
    y: point.y * cosX - depth * sinX,
    z: point.y * sinX + depth * cosX,
  };
};

/** Ponto da esfera sob o cursor, já descontada a rotação atual. */
export const screenToSphere = (
  dx: number,
  dy: number,
  { cosX, sinX, cosY, sinY }: Rotation,
): Vector => {
  const nx = dx / SPHERE_RADIUS;
  const ny = dy / SPHERE_RADIUS;
  const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));

  return {
    x: (nx * cosY - ny * sinX * sinY + nz * cosX * sinY) * SPHERE_RADIUS,
    y: (ny * cosX + nz * sinX) * SPHERE_RADIUS,
    z: (-nx * sinY - ny * sinX * cosY + nz * cosX * cosY) * SPHERE_RADIUS,
  };
};

/** Pontos distribuídos numa esfera levemente ondulada. */
export const createParticles = (): Vector[] =>
  Array.from({ length: PARTICLE_COUNT }, () => {
    const theta = Math.acos(2 * Math.random() - 1);
    const phi = Math.random() * Math.PI * 2;
    const ripple = Math.sin(theta * 3) * Math.cos(phi * 2) * 0.12;
    const radius = SPHERE_RADIUS * (1 + ripple);

    return {
      x: radius * Math.sin(theta) * Math.cos(phi),
      y: radius * Math.sin(theta) * Math.sin(phi),
      z: radius * Math.cos(theta),
    };
  });
