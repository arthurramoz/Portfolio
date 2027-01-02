import {
  getGridMetrics,
  getOrbitMetrics,
  gridPose,
  morphPose,
  poseToTransform,
  ringPose,
  type OrbitStage,
} from './pose';

const desktop: OrbitStage = {
  width: 1440,
  height: 900,
  gutter: 58,
  count: 12,
  compact: false,
};
const phone: OrbitStage = {
  width: 390,
  height: 844,
  gutter: 20,
  count: 12,
  compact: true,
  headingBottom: 200,
};

describe('órbita dos projetos', () => {
  it('o primeiro card fica de frente e o oposto, atrás e apagado', () => {
    const metrics = getOrbitMetrics(desktop);
    const front = ringPose(0, 12, 0, metrics);
    const back = ringPose(6, 12, 0, metrics);

    expect(front.x).toBeCloseTo(0);
    expect(front.opacity).toBe(1);
    expect(front.z).toBeGreaterThan(back.z);
    expect(back.opacity).toBeLessThan(0.3);
  });

  it('nenhum card aparece espelhado, em qualquer giro', () => {
    const metrics = getOrbitMetrics(desktop);
    for (let step = 0; step < 60; step += 1) {
      const { rotateY } = ringPose(3, 12, step * 0.21, metrics);
      expect(Math.abs(rotateY)).toBeLessThan(60);
    }
  });

  it.each([5, 6, 12])(
    'com %i projetos, nenhum card pula ao passar pelos lados',
    count => {
      const metrics = getOrbitMetrics({ ...desktop, count });
      const step = 0.0042;
      let previous = ringPose(0, count, 0, metrics);

      for (let spin = step; spin < Math.PI * 2; spin += step) {
        const pose = ringPose(0, count, spin, metrics);
        expect(Math.abs(pose.rotateY - previous.rotateY)).toBeLessThan(0.5);
        expect(Math.abs(pose.opacity - previous.opacity)).toBeLessThan(0.02);
        previous = pose;
      }
    },
  );

  it('com poucos projetos o anel continua largo, sem fechar no nome', () => {
    const few = getOrbitMetrics({ ...desktop, count: 5 });
    expect(few.radius).toBeGreaterThan(few.cardWidth * 1.8);
  });

  it.each([
    ['computador', desktop],
    ['celular', phone],
    ['computador com poucos projetos', { ...desktop, count: 7 }],
    ['celular com poucos projetos', { ...phone, count: 7 }],
  ])('a galeria cabe na tela do %s', (_, stage) => {
    const { cardWidth } = getOrbitMetrics(stage);
    const grid = getGridMetrics(stage);

    for (let index = 0; index < stage.count; index += 1) {
      const { x, y } = gridPose(index, stage.height, grid, cardWidth);
      expect(Math.abs(x) + grid.cardWidth / 2).toBeLessThanOrEqual(
        stage.width / 2 - stage.gutter + 0.5,
      );
      expect(Math.abs(y) + (grid.cardWidth * 0.75) / 2).toBeLessThanOrEqual(
        stage.height / 2,
      );
    }
  });

  it('na galeria o card é desenhado no tamanho real, sem ampliar a foto', () => {
    const { cardWidth } = getOrbitMetrics(desktop);
    const grid = getGridMetrics(desktop);
    const pose = gridPose(0, desktop.height, grid, cardWidth);

    expect(grid.cardWidth % 4).toBe(0);
    expect(poseToTransform(pose, grid.cardWidth / cardWidth)).toContain(
      'scale(1.0000)',
    );
  });

  it('a passagem começa na órbita e termina na galeria', () => {
    const metrics = getOrbitMetrics(desktop);
    const from = ringPose(5, 12, 1, metrics);
    const to = gridPose(5, 900, getGridMetrics(desktop), metrics.cardWidth);
    const start = morphPose(from, to, 0, 5, 12, 36);
    const end = morphPose(from, to, 1, 5, 12, 36);

    (['x', 'y', 'z', 'rotateY', 'scale', 'opacity'] as const).forEach(key => {
      expect(start[key]).toBeCloseTo(from[key]);
      expect(end[key]).toBeCloseTo(to[key]);
    });
  });
});
