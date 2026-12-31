'use client';

import { FiCheck } from 'react-icons/fi';
import {
  ButtonRow,
  LiquidAnchor,
  LiquidButton,
} from '@/components/LiquidButton';
import { useLanguage } from '@/contexts/LanguageContext';
import { useContactForm } from '@/hooks/useContactForm';
import { SPRING_POP } from '@/styles/motion';
import {
  Field,
  FieldLabel,
  Form,
  FormInput,
  FormPanel,
  FormTextarea,
  Success,
  SuccessIcon,
} from './form.styles';

const ContactForm = () => {
  const { t } = useLanguage();
  const { values, setField, handleSubmit, whatsappUrl, reset } =
    useContactForm();

  return (
    <FormPanel
      initial={{ y: 120, rotate: -3 }}
      animate={{ y: 0, rotate: 0 }}
      transition={SPRING_POP}
    >
      {whatsappUrl ? (
        <Success>
          <SuccessIcon
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={SPRING_POP}
          >
            <FiCheck size={44} aria-hidden="true" />
          </SuccessIcon>
          <p role="status">{t('contact.form.success')}</p>
          <ButtonRow>
            <LiquidAnchor
              $variant="ink"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('contact.form.openWhatsapp')}
            </LiquidAnchor>
            <LiquidButton type="button" $variant="outline" onClick={reset}>
              {t('contact.form.newMessage')}
            </LiquidButton>
          </ButtonRow>
        </Success>
      ) : (
        <Form onSubmit={handleSubmit}>
          <Field>
            <FieldLabel htmlFor="contact-name">
              {t('contact.form.name')}
            </FieldLabel>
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

          <LiquidButton type="submit" $variant="ink">
            {t('contact.form.submit')}
          </LiquidButton>
        </Form>
      )}
    </FormPanel>
  );
};

export default ContactForm;
