import {
  getActiveStep,
  getBall,
  getFloodRadius,
  getJourneyLength,
  getJourneyMoment,
  type JourneyStage,
} from './path';

const STEPS = 8;
const stage: JourneyStage = {
  width: 1440,
  height: 900,
  ground: 504,
  rise: 76,
  stepWidth: 360,
  dot: { x: 700, y: 190, radius: 11 },
};
const at = (length: number) => length / getJourneyLength(STEPS);

describe('bolinha da jornada', () => {
  it('começa como o ponto do título', () => {
    const moment = getJourneyMoment(0, STEPS);
    const ball = getBall(moment, STEPS, stage);
    expect(ball).toMatchObject({ x: 700, y: 190, squash: 0 });
    expect(ball.radius * ball.scale).toBeCloseTo(11);
    expect(getActiveStep(moment)).toBe(-1);
  });

  it('passa por todos os degraus, em ordem', () => {
    const visited = new Set<number>();
    for (let progress = 0; progress <= 1; progress += 0.001) {
      visited.add(getActiveStep(getJourneyMoment(progress, STEPS)));
    }
    expect(Array.from(visited)).toEqual([-1, 0, 1, 2, 3, 4, 5, 6, 7]);
  });

  it('pula entre dois degraus e amassa ao tocar o chão', () => {
    const landed = getBall({ drop: 1, step: 2, flood: 0 }, STEPS, stage);
    const flying = getBall({ drop: 1, step: 2.5, flood: 0 }, STEPS, stage);
    expect(flying.y).toBeLessThan(landed.y - 150);
    expect(landed.squash).toBeGreaterThan(0);
    expect(flying.squash).toBe(0);
  });

  it('cobre a tela inteira antes da próxima seção chegar', () => {
    const { flood, step } = getJourneyMoment(
      at(getJourneyLength(STEPS) - 60),
      STEPS,
    );
    expect(step).toBe(STEPS - 1);
    expect(flood).toBeCloseTo(1);
    expect(getFloodRadius(576, 460, stage, flood)).toBeGreaterThan(
      Math.hypot(1440 - 576, 460),
    );
  });
});
