import { screen, waitFor, within } from '@testing-library/react';
import { renderApp } from '@/test/render';
import CaseStudies from './Sections/Cases';
import Journey from './Sections/Journey';
import Orbit from './Sections/Orbit';

vi.stubGlobal(
  'ResizeObserver',
  vi.fn(() => ({ observe: vi.fn(), disconnect: vi.fn() })),
);

describe('órbita da home', () => {
  it('cada projeto é um link com nome que abre os detalhes ali mesmo', async () => {
    const { user } = renderApp(<Orbit />);
    const project = await screen.findByRole('link', {
      name: 'Queimando o Bacon',
    });
    expect(project).toHaveAttribute(
      'href',
      '/projetos?project=Queimando%20o%20Bacon',
    );

    await user.click(project);
    expect(
      screen.getByRole('dialog', { name: 'Queimando o Bacon' }),
    ).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    );
    expect(project).toHaveFocus();
  });

  it('oferece o currículo', async () => {
    const { user } = renderApp(<Orbit />);
    await user.click(screen.getByRole('button', { name: /baixar cv/i }));
    expect(
      within(screen.getByRole('dialog')).getAllByRole('link'),
    ).toHaveLength(2);
  });
});

describe('jornada da home', () => {
  it('conta a carreira do começo até hoje', async () => {
    renderApp(<Journey />);
    const steps = await screen.findAllByRole('listitem');
    const years = steps.map(step => Number(step.textContent?.slice(0, 4)));

    expect(years[0]).toBe(2022);
    expect(years).toEqual([...years].sort((a, b) => a - b));
  });
});

describe('cases da home', () => {
  it('começa com um aberto e abre e fecha cada um', async () => {
    const { user } = renderApp(<CaseStudies />);
    const [first, second] = await screen.findAllByRole('button');
    expect(first).toHaveAttribute('aria-expanded', 'true');

    await user.click(second);
    expect(second).toHaveAttribute('aria-expanded', 'true');
    await user.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'false');
  });
});
