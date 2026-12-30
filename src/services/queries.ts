import { queryOptions } from '@tanstack/react-query';
import {
  getCaseStudies,
  getCourses,
  getSkills,
  getTestimonials,
  getTimeline,
  getVersions,
} from './content.service';
import { getLastYearContributions } from './github.service';
import { getProjects } from './projects.service';

const HOUR = 1000 * 60 * 60;

export const projectsQuery = queryOptions({
  queryKey: ['projects'],
  queryFn: getProjects,
});

export const casesQuery = queryOptions({
  queryKey: ['cases'],
  queryFn: getCaseStudies,
});

export const timelineQuery = queryOptions({
  queryKey: ['timeline'],
  queryFn: getTimeline,
});

export const coursesQuery = queryOptions({
  queryKey: ['courses'],
  queryFn: getCourses,
});

export const skillsQuery = queryOptions({
  queryKey: ['skills'],
  queryFn: getSkills,
});

export const testimonialsQuery = queryOptions({
  queryKey: ['testimonials'],
  queryFn: getTestimonials,
});

export const versionsQuery = queryOptions({
  queryKey: ['versions'],
  queryFn: getVersions,
});

export const githubContributionsQuery = (username: string) =>
  queryOptions({
    queryKey: ['github', 'contributions', username],
    queryFn: () => getLastYearContributions(username),
    staleTime: HOUR,
    retry: 1,
  });
