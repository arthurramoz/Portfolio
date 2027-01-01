import { getTrailBall } from './trail';

const STOPS = [100, 400, 900];

describe('getTrailBall', () => {
  it('espera no primeiro degrau e termina no último', () => {
    expect(getTrailBall(0, STOPS, 40)).toMatchObject({ y: 100, active: 0 });
    expect(getTrailBall(5000, STOPS, 40)).toMatchObject({ y: 900, active: 2 });
  });

  it('sobe antes de cair no próximo degrau', () => {
    expect(getTrailBall(160, STOPS, 40).y).toBeLessThan(100);
    expect(getTrailBall(399, STOPS, 40).y).toBeCloseTo(400, -1);
  });

  it('marca o próximo degrau só quando chega nele', () => {
    expect(getTrailBall(300, STOPS, 40).active).toBe(0);
    expect(getTrailBall(395, STOPS, 40).active).toBe(1);
  });

  it('balança para um lado de cada vez', () => {
    expect(getTrailBall(250, STOPS, 40).x).toBeCloseTo(40);
    expect(getTrailBall(650, STOPS, 40).x).toBeCloseTo(-40);
  });
});
