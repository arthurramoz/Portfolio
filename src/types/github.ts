export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

export interface GitHubContributions {
  total: number;
  days: ContributionDay[];
}
