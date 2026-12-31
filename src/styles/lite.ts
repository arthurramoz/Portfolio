import { css } from 'styled-components';

export const LITE_QUERY = '(max-width: 1024px), (pointer: coarse)';
export const SHORT_QUERY = '(max-height: 520px)';
export const liteMedia = `@media ${LITE_QUERY}`;

export const solidOnLite = css`
  ${liteMedia} {
    background: ${({ theme }) => theme.colors.glassSolid};
  }
`;
