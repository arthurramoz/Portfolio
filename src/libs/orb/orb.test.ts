import { rotate, screenToSphere, SPHERE_RADIUS, toRotation } from './geometry';
import { addWave, advanceWaves, displace, type Wave } from './waves';

const origin = { x: 0, y: 0, z: SPHERE_RADIUS };

describe('orb', () => {
  it('girar não muda a distância até o centro', () => {
    const point = rotate({ x: 3, y: 4, z: 12 }, toRotation(0.7, 1.9));
    expect(Math.hypot(point.x, point.y, point.z)).toBeCloseTo(13);
  });

  it('o ponto sob o cursor volta ao lugar depois da rotação', () => {
    const rotation = toRotation(0.3, 0.8);
    const point = rotate(screenToSphere(50, -30, rotation), rotation);
    expect(point.x).toBeCloseTo(50);
    expect(point.y).toBeCloseTo(-30);
  });

  it('limita o número de ondas e apaga as fracas', () => {
    let waves: Wave[] = [];
    for (let i = 0; i < 9; i += 1) waves = addWave(waves, origin, 10);
    expect(waves).toHaveLength(5);

    for (let i = 0; i < 300; i += 1) waves = advanceWaves(waves);
    expect(waves).toHaveLength(0);
  });

  it('só desloca os pontos dentro da faixa da onda', () => {
    const wave = { origin, cosBack: 1.1, cosFront: 0.9, amplitude: 10 };
    expect(displace(origin, [wave]).z).toBeGreaterThan(SPHERE_RADIUS);

    const far = { x: SPHERE_RADIUS, y: 0, z: 0 };
    expect(displace(far, [wave])).toEqual(far);
  });
});
