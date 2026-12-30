import styled, { css } from 'styled-components';

export const ContactFormWrapper = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  padding: 40px;
  border-radius: 24px;
  background: ${({ theme }) => theme.colors.cardBg};
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};

  ${({ theme }) => theme.media.lg} {
    max-width: 580px;
    margin: 0 auto;
  }

  ${({ theme }) => theme.media.md} {
    padding: 24px 20px;
    border-radius: 20px;
  }
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const FieldLabel = styled.label`
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.title};
`;

/** Mesmo tamanho de fonte em repouso e em foco; o foco muda só a borda. */
const control = css`
  width: 100%;
  padding: 16px 18px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.colors.inputBorder};
  background: ${({ theme }) => theme.colors.inputBg};
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 400;
  color: ${({ theme }) => theme.colors.title};
`;

export const FormInput = styled.input`
  ${control}
`;

export const FormTextarea = styled.textarea`
  ${control}
  min-height: 160px;
  resize: vertical;
`;

const button = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px 28px;
  border-radius: 14px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
`;

export const FormButton = styled.button`
  ${button}
  border: none;
  background: ${({ theme }) => theme.colors.navbarCtaBg};
  color: ${({ theme }) => theme.colors.navbarCtaText};
`;

export const SecondaryButton = styled.button`
  ${button}
  border: 1px solid ${({ theme }) => theme.colors.inputBorder};
  background: transparent;
  color: ${({ theme }) => theme.colors.title};
`;

export const WhatsAppLink = styled.a`
  ${button}
  background: ${({ theme }) => theme.colors.navbarCtaBg};
  color: ${({ theme }) => theme.colors.navbarCtaText};
`;

export const SuccessMessage = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  min-height: 300px;
  text-align: center;
`;

export const SuccessIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary1}1f;
  color: ${({ theme }) => theme.colors.accentText};
`;

export const SuccessText = styled.p`
  max-width: 340px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.title};
`;
