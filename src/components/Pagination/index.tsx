'use client';

import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useLanguage } from '@/contexts/LanguageContext';
import { getPageWindow } from '@/utils/pagination';
import { NavButton, PageButton, PaginationContainer } from './styles';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  const { t } = useLanguage();

  if (totalPages <= 1) return null;

  return (
    <PaginationContainer aria-label={t('pagination.label')}>
      <NavButton
        type="button"
        aria-label={t('pagination.previous')}
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <FiChevronLeft size={18} aria-hidden="true" />
      </NavButton>

      {getPageWindow(currentPage, totalPages).map(page => (
        <PageButton
          key={page}
          type="button"
          $active={page === currentPage}
          aria-current={page === currentPage ? 'page' : undefined}
          onClick={() => onPageChange(page)}
        >
          {page}
        </PageButton>
      ))}

      <NavButton
        type="button"
        aria-label={t('pagination.next')}
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <FiChevronRight size={18} aria-hidden="true" />
      </NavButton>
    </PaginationContainer>
  );
};

export default Pagination;
