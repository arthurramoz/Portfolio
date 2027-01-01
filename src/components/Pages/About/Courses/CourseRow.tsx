'use client';

import { FiLinkedin } from 'react-icons/fi';
import { PLATFORM_LOGOS } from '@/config/courses';
import { PROFILE_LINKS } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import type { CourseItem } from '@/types/content';
import { formatMonthYear } from '@/utils/format';
import { Certificate, Details, Logo, Row, Title } from './styles';

const CourseRow = ({ course }: { course: CourseItem }) => {
  const { language, t } = useLanguage();
  const { title, platform, year, month, hours, skills = [] } = course;

  return (
    <Row>
      <Logo
        src={PLATFORM_LOGOS[platform]}
        alt=""
        width={64}
        height={64}
        loading="lazy"
      />
      <Title>
        <h3>{title}</h3>
        {skills.length > 0 && <p>{skills.join(', ')}</p>}
      </Title>
      <Details>
        <strong>{platform}</strong>
        <span>{formatMonthYear(language, year, month)}</span>
        <span>
          {hours} {t('courses.hours')}
        </span>
      </Details>
      <Certificate
        href={PROFILE_LINKS.certifications}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t('courses.certificate')}: ${title}`}
      >
        <FiLinkedin size={20} aria-hidden="true" />
      </Certificate>
    </Row>
  );
};

export default CourseRow;
