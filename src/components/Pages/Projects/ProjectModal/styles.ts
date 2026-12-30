import styled, { keyframes } from 'styled-components';
import ProjectFacts from '../ProjectFacts';
import { Tag, TagsRow } from '../shared.styles';

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const riseIn = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: ${({ theme }) => theme.onDark.scrim};
  animation: ${fadeIn} 0.2s ease;

  ${({ theme }) => theme.media.mobile} {
    padding: 0;
    align-items: stretch;
  }
`;

export const ModalContent = styled.div`
  width: 100%;
  max-width: 920px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  border-radius: 24px;
  overflow: hidden;
  background: ${({ theme }) => theme.onDark.surface};
  color: ${({ theme }) => theme.onDark.title};
  border: 1px solid ${({ theme }) => theme.onDark.border};
  box-shadow: 0 24px 80px ${({ theme }) => theme.onDark.shadow};
  animation: ${riseIn} 0.3s ease;

  ${({ theme }) => theme.media.mobile} {
    max-height: none;
    height: 100%;
    border-radius: 0;
    border: none;
  }
`;

export const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px 24px;
  border-bottom: 1px solid ${({ theme }) => theme.onDark.border};
  flex-shrink: 0;

  ${({ theme }) => theme.media.sm} {
    padding: 14px 16px;
  }
`;

export const ModalTitle = styled.h2`
  flex: 1;
  min-width: 0;
  font-size: ${({ theme }) => theme.fontSizes.h5};
  font-weight: 800;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.onDark.title};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  ${({ theme }) => theme.media.sm} {
    font-size: ${({ theme }) => theme.fontSizes.lead};
  }
`;

export const ModalCloseButton = styled.button`
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.onDark.border};
  background: transparent;
  color: ${({ theme }) => theme.onDark.title};
`;

export const ModalBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;

  /* Itens de uma coluna flex com scroll nao podem encolher (a galeria sumia) */
  & > * {
    flex-shrink: 0;
  }

  ${({ theme }) => theme.media.sm} {
    padding: 16px 16px 32px;
    gap: 16px;
  }
`;

export const ModalRole = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary1};
`;

export const ModalDescription = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.body};
  line-height: 1.65;
  color: ${({ theme }) => theme.onDark.text};
`;

export const ModalFacts = styled(ProjectFacts)`
  && li {
    color: ${({ theme }) => theme.onDark.title};
  }

  && svg {
    color: ${({ theme }) => theme.colors.primary1};
  }
`;

export const ModalTags = styled(TagsRow)`
  ${Tag} {
    background: ${({ theme }) => theme.onDark.subtle};
    color: ${({ theme }) => theme.onDark.text};
  }
`;

export const ModalSubheading = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.onDark.muted};
  margin-bottom: -8px;
`;

export const ModalLive = styled.a`
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 999px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  background: ${({ theme }) => theme.colors.primary1};
  color: ${({ theme }) => theme.colors.ink};

  ${({ theme }) => theme.media.sm} {
    align-self: stretch;
    justify-content: center;
  }
`;

export const PlatformSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 20px;
  border-top: 1px solid ${({ theme }) => theme.onDark.border};
`;

export const PlatformTitle = styled.h4`
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  color: ${({ theme }) => theme.onDark.title};
`;

export const PlatformText = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.small};
  line-height: 1.6;
  color: ${({ theme }) => theme.onDark.text};
`;
