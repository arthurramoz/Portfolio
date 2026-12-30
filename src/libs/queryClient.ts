import { QueryClient } from '@tanstack/react-query';

/**
 * O conteúdo do portfólio só muda em um novo deploy, então os dados que chegam
 * prontos do servidor não precisam ser buscados de novo no navegador.
 */
export const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { staleTime: Infinity, refetchOnWindowFocus: false },
    },
  });
