import { screen, waitFor, within } from '@testing-library/react';
import { renderApp } from '@/test/render';
import type { ProjectItem } from '@/types/project';
import ProjectsPage from './index';
import ProjectCard from './ProjectCard';

const project: ProjectItem = {
  title: 'Loja Teste',
  context: 'personal',
  descriptionKey: 'Uma loja de teste',
  tags: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Prisma', 'Docker'],
  link: 'https://exemplo.com',
  year: 2026,
  projectType: 'ecommerce',
  platformType: 'web',
};

describe('ProjectCard', () => {
  it('abre pelo teclado e devolve o projeto', async () => {
    const onOpen = vi.fn();
    const { user } = renderApp(
      <ProjectCard project={project} onOpen={onOpen} />,
    );

    await user.tab();
    expect(screen.getByRole('button', { name: 'Loja Teste' })).toHaveFocus();
    await user.keyboard('{Enter}');

    expect(onOpen).toHaveBeenCalledWith(project);
  });

  it('com href vira link, e o site publicado abre em nova aba', () => {
    renderApp(<ProjectCard project={project} href="/projetos?project=x" />);

    expect(screen.getByRole('link', { name: 'Loja Teste' })).toHaveAttribute(
      'href',
      '/projetos?project=x',
    );
    const live = screen.getByRole('link', { name: /: Loja Teste/ });
    expect(live).toHaveAttribute('target', '_blank');
    expect(live).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });

  it('resume as tecnologias que não cabem', () => {
    renderApp(<ProjectCard project={project} href="/x" />);
    expect(screen.getByText('+2')).toBeInTheDocument();
    expect(screen.queryByText('Docker')).not.toBeInTheDocument();
  });
});

describe('página de projetos', () => {
  const cards = () => screen.getAllByRole('article').length;

  it('filtra e a contagem do botão bate com os cards', async () => {
    const { user } = renderApp(<ProjectsPage />);
    const landing = await screen.findByRole('button', { name: /^Landing/ });
    const total = cards();

    await user.click(landing);

    expect(landing).toHaveAttribute('aria-pressed', 'true');
    expect(cards()).toBe(
      Number(within(landing).getByText(/^\d+$/).textContent),
    );
    expect(cards()).toBeLessThan(total);
  });

  it('abre o modal, fecha com Esc e devolve o foco', async () => {
    const { user } = renderApp(<ProjectsPage />);
    const opener = await screen.findByRole('button', {
      name: 'Certeza que Tem',
    });

    await user.click(opener);
    const dialog = screen.getByRole('dialog', { name: 'Certeza que Tem' });
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    expect(document.body.style.overflow).toBe('hidden');

    await user.keyboard('{Escape}');
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    );
    expect(opener).toHaveFocus();
    expect(document.body.style.overflow).toBe('');
  });

  it('abre direto o projeto do link', async () => {
    window.history.replaceState(null, '', '/projetos?project=elementa');
    renderApp(<ProjectsPage />);
    expect(
      await screen.findByRole('dialog', { name: /elementa/i }),
    ).toBeInTheDocument();
  });
});
