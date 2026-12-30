'use client';

import styled from 'styled-components';
import { useLanguage } from '@/contexts/LanguageContext';

export const MAIN_CONTENT_ID = 'conteudo';

const Anchor = styled.a`
  position: fixed;
  top: 12px;
  left: 12px;
  z-index: 10000;
  padding: 12px 20px;
  border-radius: 999px;
  font-size: 1rem;
  font-weight: 700;
  background: ${({ theme }) => theme.colors.btnPrimaryBg};
  color: ${({ theme }) => theme.colors.btnPrimaryText};
  transform: translateY(-200%);

  &:focus-visible {
    transform: translateY(0);
  }
`;

/** Primeiro item do Tab: pula o menu e vai direto ao conteúdo da página. */
const SkipLink = () => {
  const { t } = useLanguage();

  return (
    <Anchor href={`#${MAIN_CONTENT_ID}`}>
      {t('a11y.skipToContent' as Parameters<typeof t>[0])}
    </Anchor>
  );
};

export default SkipLink;
