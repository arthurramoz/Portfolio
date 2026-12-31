import { createSpin } from './spin';

describe('giro da órbita', () => {
  it('gira sozinho e para quando está em pausa', () => {
    const spin = createSpin();
    spin.advance(16.7);
    const moved = spin.angle;
    expect(moved).toBeLessThan(0);

    spin.pause(true);
    spin.advance(16.7);
    expect(spin.angle).toBe(moved);
  });

  it('arrastar move, continua com inércia e não conta como clique', () => {
    const spin = createSpin();
    spin.grab(100);
    spin.drag(160, 500);
    spin.release();
    expect(spin.wasDragged).toBe(true);

    const released = spin.angle;
    spin.advance(16.7);
    expect(spin.angle).toBeGreaterThan(released);
  });

  it('um toque parado continua sendo um clique', () => {
    const spin = createSpin();
    spin.grab(100);
    spin.drag(102, 500);
    spin.release();
    expect(spin.wasDragged).toBe(false);
  });

  it('traz o projeto focado para a frente', () => {
    const spin = createSpin();
    spin.face(3, 12);
    expect(Math.cos((3 / 12) * Math.PI * 2 + spin.angle)).toBeCloseTo(1);
  });
});
