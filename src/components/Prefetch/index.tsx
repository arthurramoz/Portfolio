import type { ReactNode } from 'react';
import {
  dehydrate,
  HydrationBoundary,
  type QueryKey,
} from '@tanstack/react-query';
import { createQueryClient } from '@/libs/queryClient';

interface PrefetchableQuery {
  queryKey: QueryKey;
  // Cada query tem o próprio tipo de dado; aqui só importa a chave
  queryFn?: unknown;
}

interface PrefetchProps {
  queries: PrefetchableQuery[];
  children: ReactNode;
}

/**
 * Busca os dados no servidor e entrega a página já preenchida: o HTML sai com o
 * conteúdo (importante para SEO) e o React Query assume no navegador.
 */
const Prefetch = async ({ queries, children }: PrefetchProps) => {
  const queryClient = createQueryClient();

  await Promise.all(
    queries.map(query =>
      queryClient.prefetchQuery(
        query as Parameters<typeof queryClient.prefetchQuery>[0],
      ),
    ),
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {children}
    </HydrationBoundary>
  );
};

export default Prefetch;
