import styled from 'styled-components';

const RAIL = '150px';
const COMPACT_RAIL = '76px';

export const Trail = styled.div`
  position: relative;

  ol {
    list-style: none;
  }

  ${({ theme }) => theme.media.tablet} {
    margin-top: 72px;
  }
`;

export const Entry = styled.li`
  display: grid;
  grid-template-columns: minmax(0, 4fr) ${RAIL} minmax(0, 7fr);
  padding-bottom: clamp(72px, 13svh, 120px);

  &:last-child {
    padding-bottom: 0;
  }

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: ${COMPACT_RAIL} minmax(0, 1fr);
    padding-bottom: 64px;
  }
`;

export const Year = styled.strong`
  font-size: ${({ theme }) => theme.fontSizes.scene};
  font-weight: 800;
  line-height: 0.8;
  letter-spacing: -0.06em;
  text-align: right;
  color: ${({ theme }) => theme.colors.subtitle};
  transition: color 0.25s;

  ${Entry}[data-active='true'] & {
    color: ${({ theme }) => theme.colors.accentText};
  }

  ${({ theme }) => theme.media.tablet} {
    grid-column: 2;
    margin-bottom: 18px;
    text-align: left;
  }
`;

export const Rail = styled.div`
  padding-top: clamp(40px, 6vw, 88px);

  ${({ theme }) => theme.media.tablet} {
    grid-column: 1;
    grid-row: 1 / span 2;
    padding-top: 36px;
  }
`;

export const Stop = styled.span`
  display: block;
  width: 72px;
  height: 6px;
  margin: 0 auto;
  border-radius: 6px;
  background: ${({ theme }) => theme.colors.title};

  ${({ theme }) => theme.media.tablet} {
    width: 48px;
    margin: 0;
  }
`;

export const Description = styled.div`
  h3 {
    margin: 12px 0;
    font-size: ${({ theme }) => theme.fontSizes.h3};
    font-weight: 800;
    line-height: 1.08;
    letter-spacing: -0.035em;
  }

  p {
    max-width: 66ch;
    font-size: ${({ theme }) => theme.fontSizes.lead};
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.subtitle};
  }

  ${({ theme }) => theme.media.tablet} {
    grid-column: 2;

    h3 {
      font-size: ${({ theme }) => theme.fontSizes.h4};
    }

    p {
      font-size: ${({ theme }) => theme.fontSizes.body};
    }
  }
`;

export const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 18px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.accentText};
`;

export const Ball = styled.div`
  position: absolute;
  top: 0;
  left: -26px;
  width: 52px;
  height: 52px;
  margin-top: -26px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary1};
  pointer-events: none;
  visibility: hidden;
  will-change: transform;

  ${({ theme }) => theme.media.tablet} {
    left: -18px;
    width: 36px;
    height: 36px;
    margin-top: -18px;
  }
`;
