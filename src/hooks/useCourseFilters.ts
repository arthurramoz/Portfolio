'use client';

import { useMemo, useState } from 'react';
import { COURSES_PER_PAGE } from '@/config/courses';
import type { CourseItem } from '@/types/content';

const unique = (values: string[]) =>
  Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));

const toggle = (selected: string[], value: string) =>
  selected.includes(value)
    ? selected.filter(item => item !== value)
    : [...selected, value];

/** Filtros por organização e tecnologia, com paginação. Lista vazia = todos. */
export const useCourseFilters = (courses: CourseItem[]) => {
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  const options = useMemo(
    () => ({
      platforms: unique(courses.map(course => course.platform)),
      skills: unique(courses.flatMap(course => course.skills ?? [])),
    }),
    [courses],
  );

  const filtered = useMemo(
    () =>
      courses.filter(
        course =>
          (platforms.length === 0 || platforms.includes(course.platform)) &&
          (skills.length === 0 ||
            course.skills?.some(skill => skills.includes(skill))),
      ),
    [courses, platforms, skills],
  );

  const start = (page - 1) * COURSES_PER_PAGE;

  return {
    options,
    platforms,
    skills,
    page,
    setPage,
    totalPages: Math.ceil(filtered.length / COURSES_PER_PAGE),
    visible: filtered.slice(start, start + COURSES_PER_PAGE),
    togglePlatform: (value: string | null) => {
      setPlatforms(current => (value ? toggle(current, value) : []));
      setPage(1);
    },
    toggleSkill: (value: string | null) => {
      setSkills(current => (value ? toggle(current, value) : []));
      setPage(1);
    },
  };
};
