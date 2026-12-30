import styled from 'styled-components';

export const Container = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: ${({ theme }) => theme.onDark.canvas};

  /* O símbolo da marca fica branco: este quadro é sempre escuro */
  svg g {
    stroke: ${({ theme }) => theme.onDark.title};
  }
`;

export const Screen = styled.div`
  position: absolute;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.onDark.border};

  img {
    display: block;
    object-fit: cover;
  }
`;

/** Escurece as telas atrás do texto. */
export const Vignette = styled.div`
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse 55% 60% at 50% 50%,
    ${({ theme }) => theme.onDark.canvas} 40%,
    transparent 100%
  );
`;

export const CenterContent = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 24px;
  text-align: center;
`;

export const MainTitle = styled.h1`
  font-size: ${({ theme }) => theme.fontSizes.display};
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.04em;
  color: ${({ theme }) => theme.onDark.title};
`;

export const Subtitle = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.h5};
  color: ${({ theme }) => theme.onDark.text};
`;

export const TagsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  max-width: 500px;
`;

export const Tag = styled.span`
  padding: 6px 14px;
  border-radius: 8px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  background: ${({ theme }) => theme.onDark.subtle};
  color: ${({ theme }) => theme.onDark.text};
`;
