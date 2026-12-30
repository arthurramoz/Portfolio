import type { ContributionDay, GitHubContributions } from '@/types/github';

const API_URL = 'https://github-contributions-api.jogruber.de/v4';

interface ContributionsResponse {
  total: { lastYear: number };
  contributions: ContributionDay[];
}

export const getLastYearContributions = async (
  username: string,
): Promise<GitHubContributions> => {
  const response = await fetch(`${API_URL}/${username}?y=last`);
  if (!response.ok) {
    throw new Error(`GitHub contributions: HTTP ${response.status}`);
  }

  const data: ContributionsResponse = await response.json();
  return { total: data.total.lastYear, days: data.contributions };
};
