'use client';

import { useState, type FormEvent } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  buildWhatsAppUrl,
  type ContactMessage,
} from '@/services/contact.service';

const EMPTY: ContactMessage = { name: '', message: '' };

export const useContactForm = () => {
  const { t } = useLanguage();
  const [values, setValues] = useState(EMPTY);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const setField = (field: keyof ContactMessage, value: string) =>
    setValues(previous => ({ ...previous, [field]: value }));

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const url = buildWhatsAppUrl(values, {
      intro: t('contact.form.intro'),
      name: t('contact.form.name'),
      message: t('contact.form.message'),
    });

    window.open(url, '_blank', 'noopener,noreferrer');
    setWhatsappUrl(url);
    setValues(EMPTY);
  };

  return {
    values,
    setField,
    handleSubmit,
    whatsappUrl,
    reset: () => setWhatsappUrl(null),
  };
};
