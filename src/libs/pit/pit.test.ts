import { createPit, getBallRadii, type Pit } from './pit';

const WIDTH = 1200;
const HEIGHT = 560;
const LEVELS = [
  4, 4, 4, 4, 4, 4, 4, 2, 3, 3, 4, 3, 3, 2, 3, 3, 4, 4, 4, 2, 4, 3,
];

const play = (pit: Pit, seconds: number) => {
  for (let frame = 0; frame < seconds * 60; frame += 1) pit.step(1000 / 60);
};

describe('getBallRadii', () => {
  it('quem tem mais domínio fica maior', () => {
    const [low, middle, high] = getBallRadii([2, 3, 4], 300, 300);
    expect(low).toBeLessThan(middle);
    expect(middle).toBeLessThan(high);
  });

  it('as bolas cabem no espaço, no computador e no celular', () => {
    [
      [WIDTH, HEIGHT],
      [330, 520],
    ].forEach(([width, height]) => {
      const area = getBallRadii(LEVELS, width, height).reduce(
        (total, radius) => total + Math.PI * radius ** 2,
        0,
      );
      expect(area).toBeLessThan(width * height * 0.6);
    });
  });
});

describe('createPit', () => {
  it('todas caem, ficam dentro e param', () => {
    const pit = createPit(getBallRadii(LEVELS, WIDTH, HEIGHT), WIDTH, HEIGHT);
    expect(pit.balls.every(ball => ball.y < 0)).toBe(true);

    play(pit, 12);

    pit.balls.forEach(({ x, y, radius }) => {
      expect(x).toBeGreaterThanOrEqual(radius - 1);
      expect(x).toBeLessThanOrEqual(WIDTH - radius + 1);
      expect(y).toBeGreaterThanOrEqual(radius - 1);
      expect(y).toBeLessThanOrEqual(HEIGHT - radius + 1);
    });
    expect(pit.resting).toBe(true);
  });

  it('a bola segue o ponteiro e volta a cair quando é solta', () => {
    const pit = createPit([40], 400, 400);
    play(pit, 4);
    pit.grab(0, 200, 100);
    play(pit, 1);
    expect(pit.balls[0].y).toBeCloseTo(100, 0);
    expect(pit.resting).toBe(false);

    pit.release();
    play(pit, 4);
    expect(pit.balls[0].y).toBeCloseTo(360, 0);
    expect(pit.resting).toBe(true);
  });
});
