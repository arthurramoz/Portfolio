'use client';

import type { ReactNode } from 'react';
import type { UseQueryResult } from '@tanstack/react-query';
import styled from 'styled-components';
import { useLanguage } from '@/contexts/LanguageContext';

const Message = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 64px 24px;
  text-align: center;
  font-size: ${({ theme }) => theme.fontSizes.body};
  color: ${({ theme }) => theme.colors.subtitle};
`;

const RetryButton = styled.button`
  padding: 12px 22px;
  border: none;
  border-radius: 999px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  background: ${({ theme }) => theme.colors.btnPrimaryBg};
  color: ${({ theme }) => theme.colors.btnPrimaryText};
`;

interface ContentStateProps<T> {
  query: UseQueryResult<T[]>;
  /** Texto ou bloco exibido quando a consulta volta sem itens. */
  empty: ReactNode;
  children: (items: T[]) => ReactNode;
}

/** Cobre os quatro estados de uma lista: carregando, erro, vazia e pronta. */
const ContentState = <T,>({ query, empty, children }: ContentStateProps<T>) => {
  const { t } = useLanguage();

  if (query.isPending) {
    return <Message role="status">{t('content.loading')}</Message>;
  }

  if (query.isError) {
    return (
      <Message role="alert">
        {t('content.error')}
        <RetryButton type="button" onClick={() => query.refetch()}>
          {t('content.retry')}
        </RetryButton>
      </Message>
    );
  }

  if (query.data.length === 0) {
    return typeof empty === 'string' ? <Message>{empty}</Message> : empty;
  }

  return children(query.data);
};

export default ContentState;
