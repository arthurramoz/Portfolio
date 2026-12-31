import type {
  CaseStudy,
  CourseItem,
  SkillRow,
  Testimonial,
  TimelineEntry,
  VersionEntry,
} from '@/types/content';

export const getCaseStudies = async (): Promise<CaseStudy[]> =>
  (await import('@/mock/cases.json')).default;

export const getTimeline = async (): Promise<TimelineEntry[]> =>
  (await import('@/mock/timeline.json')).default as TimelineEntry[];

export const getCourses = async (): Promise<CourseItem[]> =>
  (await import('@/mock/courses.json')).default;

export const getSkills = async (): Promise<SkillRow[]> =>
  (await import('@/mock/skills.json')).default;

export const getTestimonials = async (): Promise<Testimonial[]> =>
  (await import('@/mock/testimonials.json')).default;

export const getVersions = async (): Promise<VersionEntry[]> =>
  (await import('@/mock/versions.json')).default;

export const selectOldestFirst = (entries: TimelineEntry[]): TimelineEntry[] =>
  [...entries].reverse();
