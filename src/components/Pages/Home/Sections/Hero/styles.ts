import styled, { keyframes } from 'styled-components';

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const Availability = styled.p`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 20px 0 0;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.text};

  ${({ theme }) => theme.media.lg} {
    justify-content: center;
  }
`;

export const StatusDot = styled.span`
  flex: 0 0 7px;
  height: 7px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.success};
`;

export const Section = styled.section`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  width: 100%;
  overflow: hidden;
  padding: 6rem 24px 0;
  max-width: ${({ theme }) => theme.max};
  background: transparent;

  ${({ theme }) => theme.media.lg} {
    padding-top: 7rem;
    min-height: auto;
    padding-bottom: 2rem;
  }

  ${({ theme }) => theme.media.sm} {
    padding: 8.5rem clamp(20px, 6vw, 32px) 3rem;
    min-height: auto;
  }
`;

export const Content = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 20px;
  padding-left: 40px;

  ${({ theme }) => theme.media.lg} {
    flex-direction: column;
    text-align: center;
    padding-left: 0;
    gap: 28px;
  }

  ${({ theme }) => theme.media.sm} {
    gap: 20px;
  }
`;

export const TextBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;

  ${({ theme }) => theme.media.lg} {
    align-items: center;
    gap: 20px;
  }

  ${({ theme }) => theme.media.sm} {
    gap: 16px;
    width: 100%;
  }
`;

export const Greeting = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accentText};

  animation: ${fadeInUp} 0.7s cubic-bezier(0.25, 0.1, 0.25, 1) both;
  animation-delay: 0.1s;
`;

export const Name = styled.h1`
  font-size: ${({ theme }) => theme.fontSizes.display};
  font-weight: 800;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.colors.title};
  line-height: 1.05;
  margin: 8px 0 12px;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.title} 0%,
    ${({ theme }) => theme.colors.textGradientEnd} 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  animation: ${fadeInUp} 0.7s cubic-bezier(0.25, 0.1, 0.25, 1) both;
  animation-delay: 0.2s;

  ${({ theme }) => theme.media.lg} {
    font-size: ${({ theme }) => theme.fontSizes.h2};
    margin: 6px 0 10px;
  }

  ${({ theme }) => theme.media.sm} {
    font-size: ${({ theme }) => theme.fontSizes.fluid};
    line-height: 1.15;
    margin: 4px 0 8px;
  }
`;

export const InfoBlock = styled.div`
  animation: ${fadeInUp} 0.7s cubic-bezier(0.25, 0.1, 0.25, 1) both;
  animation-delay: 0.3s;
`;

export const Description = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.lead};
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.text};
  max-width: 500px;
  font-weight: 400;

  ${({ theme }) => theme.media.lg} {
    font-size: ${({ theme }) => theme.fontSizes.body};
    max-width: 560px;
  }

  ${({ theme }) => theme.media.sm} {
    font-size: ${({ theme }) => theme.fontSizes.body};
    line-height: 1.55;
    max-width: 100%;
  }
`;

export const ProfileDetails = styled.details`
  margin-top: 24px;
  color: ${({ theme }) => theme.colors.subtitle};

  summary {
    width: fit-content;
    padding-block: 12px;
    font-size: ${({ theme }) => theme.fontSizes.caption};
    cursor: pointer;
  }

  ${({ theme }) => theme.media.lg} {
    summary {
      margin-inline: auto;
    }
  }
`;

export const Facts = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 10px 24px;
  list-style: none;
  margin: 28px 0 0;
  padding: 20px 0 0;
  max-width: 560px;
  border-top: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};

  ${({ theme }) => theme.media.lg} {
    justify-content: center;
    margin-left: auto;
    margin-right: auto;
  }

  ${({ theme }) => theme.media.sm} {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px 16px;
    margin-top: 20px;
    padding-top: 16px;
    text-align: left;
  }
`;

export const Fact = styled.li`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 500;
  color: ${({ theme }) => theme.colors.subtitle};

  strong {
    font-size: ${({ theme }) => theme.fontSizes.body};
    font-weight: 800;
    color: ${({ theme }) => theme.colors.title};
  }

  svg {
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.accentText};
  }

  ${({ theme }) => theme.media.sm} {
    font-size: ${({ theme }) => theme.fontSizes.caption};
  }
`;
