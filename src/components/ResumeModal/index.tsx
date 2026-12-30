'use client';

import { AnimatePresence } from 'motion/react';
import { FiDownload, FiFileText, FiX } from 'react-icons/fi';
import Flag from '@/components/Flag';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useScrollLock } from '@/hooks/useScrollLock';
import { EASE_OUT } from '@/styles/motion';
import {
  Backdrop,
  CloseButton,
  DownloadPill,
  HeaderContent,
  HeaderIconWrap,
  HeaderTitleRow,
  MobileDragHandle,
  ModalContainer,
  ModalFooterNote,
  ModalHeader,
  ModalSubtitle,
  ModalTitle,
  OptionCard,
  OptionDetails,
  OptionMeta,
  OptionsList,
  OptionTitle,
} from './styles';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TITLE_ID = 'resume-modal-title';
/** Espera o download começar antes de fechar o diálogo. */
const CLOSE_DELAY = 250;

const RESUMES = [
  {
    labelKey: 'hero.btn.resume.pt',
    meta: 'PDF • PT-BR',
    href: '/resume/Arthur%20Moreira%20Ramos.pdf',
    fileName: 'Arthur Moreira Ramos - Curriculo.pdf',
    flag: 'https://flagcdn.com/w80/br.png',
  },
  {
    labelKey: 'hero.btn.resume.en',
    meta: 'PDF • EN-US',
    href: '/resume/Arthur%20Moreira%20Ramos%20English.pdf',
    fileName: 'Arthur Moreira Ramos - Resume.pdf',
    flag: 'https://flagcdn.com/w80/us.png',
  },
];

const ResumeModal = ({ isOpen, onClose }: ResumeModalProps) => {
  const { t } = useLanguage();
  const dialogRef = useFocusTrap<HTMLDivElement>(isOpen, onClose);
  useScrollLock(isOpen);

  return (
    <AnimatePresence>
      {isOpen && (
        <Backdrop
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={event => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <ModalContainer
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={TITLE_ID}
            tabIndex={-1}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
          >
            <MobileDragHandle aria-hidden="true" />

            <ModalHeader>
              <HeaderContent>
                <HeaderTitleRow>
                  <HeaderIconWrap aria-hidden="true">
                    <FiFileText size={18} />
                  </HeaderIconWrap>
                  <ModalTitle id={TITLE_ID}>{t('hero.btn.resume')}</ModalTitle>
                </HeaderTitleRow>
                <ModalSubtitle>{t('resume.subtitle')}</ModalSubtitle>
              </HeaderContent>

              <CloseButton
                type="button"
                onClick={onClose}
                aria-label={t('projects.modal.close')}
              >
                <FiX size={18} aria-hidden="true" />
              </CloseButton>
            </ModalHeader>

            <OptionsList>
              {RESUMES.map(({ labelKey, meta, href, fileName, flag }) => (
                <OptionCard
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={fileName}
                  onClick={() => setTimeout(onClose, CLOSE_DELAY)}
                >
                  <Flag src={flag} width={34} />
                  <OptionDetails>
                    <OptionTitle>{t(labelKey)}</OptionTitle>
                    <OptionMeta>{meta}</OptionMeta>
                  </OptionDetails>
                  <DownloadPill>
                    <FiDownload size={14} aria-hidden="true" />
                    <span>{t('resume.download')}</span>
                  </DownloadPill>
                </OptionCard>
              ))}
            </OptionsList>

            <ModalFooterNote>{t('resume.footer')}</ModalFooterNote>
          </ModalContainer>
        </Backdrop>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
