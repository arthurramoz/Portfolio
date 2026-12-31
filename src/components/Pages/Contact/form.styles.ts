import styled, { css } from 'styled-components';
import { motion } from 'motion/react';

export const FormPanel = styled(motion.div)`
  padding: clamp(24px, 3vw, 44px);
  border-radius: 36px;
  background: ${({ theme }) => theme.colors.primary1};
  color: ${({ theme }) => theme.colors.ink};

  ${({ theme }) => theme.media.tablet} {
    border-radius: 28px;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 22px;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

export const FieldLabel = styled.label`
  font-size: ${({ theme }) => theme.fontSizes.h5};
  font-weight: 800;
  letter-spacing: -0.02em;
`;

const control = css`
  width: 100%;
  padding: 18px 22px;
  border: 2px solid ${({ theme }) => theme.colors.ink};
  border-radius: 18px;
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.ink};
  color-scheme: light;
  font-size: ${({ theme }) => theme.fontSizes.lead};
  font-weight: 400;

  &&&:focus-visible {
    border-color: ${({ theme }) => theme.colors.ink};
    box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.ink};
  }
`;

export const FormInput = styled.input`
  ${control}
`;

export const FormTextarea = styled.textarea`
  ${control}
  min-height: 190px;
  resize: vertical;
`;

export const Success = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 24px;
  min-height: 380px;

  > p {
    max-width: 30ch;
    font-size: ${({ theme }) => theme.fontSizes.h4};
    font-weight: 700;
    line-height: 1.3;
    letter-spacing: -0.02em;
  }
`;

export const SuccessIcon = styled(motion.div)`
  display: grid;
  place-items: center;
  width: 88px;
  height: 88px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.colors.primary1};
`;
