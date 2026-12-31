import styled from 'styled-components';
import ProjectFacts from '../ProjectFacts';
import { Tag, TagsRow } from '../shared.styles';

export const ModalDialog = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100000;
  color: ${({ theme }) => theme.onDark.title};
`;

export const Backdrop = styled.div`
  position: absolute;
  inset: 0;
  background: ${({ theme }) => theme.onDark.surface};
`;

export const ModalScroll = styled.div`
  position: absolute;
  inset: 0;
  overflow-x: clip;
  overflow-y: auto;
  overscroll-behavior: contain;
`;

export const ModalCloseButton = styled.button`
  position: fixed;
  z-index: 2;
  top: 20px;
  right: 24px;
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border: none;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary1};
  color: ${({ theme }) => theme.colors.ink};

  ${({ theme }) => theme.media.mobile} {
    top: 12px;
    right: 14px;
    width: 48px;
    height: 48px;
  }
`;

export const ModalLead = styled.div<{ $solo: boolean }>`
  min-height: 100svh;
  display: grid;
  grid-template-columns: ${({ $solo }) =>
    $solo ? 'minmax(0, 820px)' : 'minmax(0, 7fr) minmax(0, 5fr)'};
  align-items: center;
  gap: 4vw;
  padding: 88px ${({ theme }) => theme.gutter};

  ${({ theme }) => theme.media.tablet} {
    min-height: 0;
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
    padding: 76px ${({ theme }) => theme.gutter} 32px;
  }
`;

export const ModalMedia = styled.div`
  aspect-ratio: 4 / 3;
  max-height: calc(100svh - 176px);
  overflow: hidden;
  border-radius: 22px;
  background: ${({ theme }) => theme.onDark.canvas};
  transform-origin: 0 0;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 0 0;
  }
`;

export const ModalText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
`;

export const ModalTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.overlay};
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.045em;
  color: ${({ theme }) => theme.onDark.title};
`;

export const ModalMore = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 0 ${({ theme }) => theme.gutter} 96px;
`;

export const ModalRole = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.h5};
  font-weight: 700;
  line-height: 1.3;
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
    padding: 8px 14px;
    border-radius: 999px;
    background: ${({ theme }) => theme.onDark.subtle};
    color: ${({ theme }) => theme.onDark.text};
  }
`;

export const ModalSubheading = styled.h3`
  margin-top: 16px;
  font-size: ${({ theme }) => theme.fontSizes.h4};
  font-weight: 800;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.onDark.title};
`;

export const PlatformSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 20px;
  border-top: 1px solid ${({ theme }) => theme.onDark.border};
`;

export const PlatformTitle = styled.h4`
  font-size: ${({ theme }) => theme.fontSizes.h5};
  font-weight: 700;
  color: ${({ theme }) => theme.onDark.title};
`;

export const PlatformText = styled.p`
  max-width: 78ch;
  font-size: ${({ theme }) => theme.fontSizes.body};
  line-height: 1.6;
  color: ${({ theme }) => theme.onDark.text};
`;
