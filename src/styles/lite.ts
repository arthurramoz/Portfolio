import { css } from 'styled-components';

export const LITE_QUERY = '(max-width: 1024px), (pointer: coarse)';
export const liteMedia = `@media ${LITE_QUERY}`;

export const solidOnLite = css`
  ${liteMedia} {
    background: ${({ theme }) => theme.colors.glassSolid};
  }
`;
