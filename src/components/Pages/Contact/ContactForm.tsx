'use client';

import { FiCheck, FiSend } from 'react-icons/fi';
import { useLanguage } from '@/contexts/LanguageContext';
import { useContactForm } from '@/hooks/useContactForm';
import {
  ContactFormWrapper,
  Field,
  FieldLabel,
  FormButton,
  FormInput,
  FormTextarea,
  SecondaryButton,
  SuccessIcon,
  SuccessMessage,
  SuccessText,
  WhatsAppLink,
} from './form.styles';

const ContactForm = () => {
  const { t } = useLanguage();
  const { values, setField, handleSubmit, whatsappUrl, reset } =
    useContactForm();

  if (whatsappUrl) {
    return (
      <ContactFormWrapper as="div">
        <SuccessMessage>
          <SuccessIcon>
            <FiCheck size={32} aria-hidden="true" />
          </SuccessIcon>
          <SuccessText role="status">{t('contact.form.success')}</SuccessText>
          <WhatsAppLink
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('contact.form.openWhatsapp')}
          </WhatsAppLink>
          <SecondaryButton type="button" onClick={reset}>
            {t('contact.form.newMessage')}
          </SecondaryButton>
        </SuccessMessage>
      </ContactFormWrapper>
    );
  }

  return (
    <ContactFormWrapper onSubmit={handleSubmit}>
      <Field>
        <FieldLabel htmlFor="contact-name">{t('contact.form.name')}</FieldLabel>
        <FormInput
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={event => setField('name', event.target.value)}
          required
        />
      </Field>

      <Field>
        <FieldLabel htmlFor="contact-message">
          {t('contact.form.message')}
        </FieldLabel>
        <FormTextarea
          id="contact-message"
          name="message"
          autoComplete="off"
          value={values.message}
          onChange={event => setField('message', event.target.value)}
          required
        />
      </Field>

      <FormButton type="submit">
        {t('contact.form.submit')}
        <FiSend size={16} aria-hidden="true" />
      </FormButton>
    </ContactFormWrapper>
  );
};

export default ContactForm;
