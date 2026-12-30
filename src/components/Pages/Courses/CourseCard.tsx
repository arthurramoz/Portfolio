'use client';

import { FiLinkedin } from 'react-icons/fi';
import { PLATFORM_LOGOS } from '@/config/courses';
import { PROFILE_LINKS } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import type { CourseItem } from '@/types/content';
import { formatMonthYear } from '@/utils/format';
import {
  Card,
  CertificateLink,
  CourseInfo,
  CourseMeta,
  CourseTitle,
  PlatformBadge,
  PlatformLogo,
  SkillsRow,
  SkillTag,
} from './styles';

const CourseCard = ({ course }: { course: CourseItem }) => {
  const { language, t } = useLanguage();
  const logo = PLATFORM_LOGOS[course.platform];

  return (
    <Card>
      {logo && (
        <PlatformLogo src={logo} alt="" width={76} height={76} loading="lazy" />
      )}
      <CourseInfo>
        <CourseTitle>
          {course.title}
          <CertificateLink
            href={PROFILE_LINKS.certifications}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t('courses.certificate')}: ${course.title}`}
          >
            <FiLinkedin size={16} aria-hidden="true" />
          </CertificateLink>
        </CourseTitle>
        <CourseMeta>
          {formatMonthYear(language, course.year, course.month)} •{' '}
          {course.hours} {t('courses.hours')}
        </CourseMeta>
        {course.skills && (
          <SkillsRow>
            {course.skills.map(skill => (
              <SkillTag key={skill}>{skill}</SkillTag>
            ))}
          </SkillsRow>
        )}
      </CourseInfo>
      <PlatformBadge>{course.platform}</PlatformBadge>
    </Card>
  );
};

export default CourseCard;
