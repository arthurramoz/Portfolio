import type { ReactNode } from 'react';
import {
  dehydrate,
  HydrationBoundary,
  type QueryKey,
} from '@tanstack/react-query';
import { createQueryClient } from '@/libs/queryClient';

interface PrefetchableQuery {
  queryKey: QueryKey;
  queryFn?: unknown;
}

interface PrefetchProps {
  queries: PrefetchableQuery[];
  children: ReactNode;
}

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
