import { PROFILE_LINKS } from '@/config/profile';

export interface ContactMessage {
  name: string;
  message: string;
}

export interface ContactLabels {
  intro: string;
  name: string;
  message: string;
}

/** Link do WhatsApp com a mensagem já preenchida no idioma do visitante. */
export const buildWhatsAppUrl = (
  { name, message }: ContactMessage,
  labels: ContactLabels,
) => {
  const text = `${labels.intro}\n\n${labels.name}: ${name.trim()}\n${
    labels.message
  }: ${message.trim()}`;

  return `https://wa.me/${PROFILE_LINKS.whatsapp}?text=${encodeURIComponent(
    text,
  )}`;
};
