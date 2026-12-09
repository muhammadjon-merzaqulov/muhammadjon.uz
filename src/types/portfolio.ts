export type Locale = "en" | "uz" | "ru";

export type LocalizedText = Record<Locale, string>;

export type ProjectCategory =
  | "production"
  | "ai-ml"
  | "data-bi"
  | "ml-labs";

export interface SvgArchNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  width: number;
  height: number;
  accent: "indigo" | "cyan" | "emerald" | "amber";
  role: LocalizedText;
  metric: string;
}

export interface SvgArchEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ArchitectureSpec {
  title: LocalizedText;
  nodes: SvgArchNode[];
  edges: SvgArchEdge[];
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  categories: ProjectCategory[];
  badge: LocalizedText;
  period: string;
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  impactMetrics: {
    value: string;
    label: LocalizedText;
  }[];
  highlights: Record<Locale, string[]>;
  techStack: string[];
  links: {
    live?: string;
    github?: string;
    secondaryGithub?: string;
    secondaryGithubLabel?: string;
    videoDemo?: string;
    report?: string;
  };
  featuredSpan?: "wide" | "normal";
  architecture: ArchitectureSpec;
}

export interface MlLabModule {
  id: string;
  title: LocalizedText;
  domain: LocalizedText;
  algorithms: string[];
  bestMetric: string;
  secondaryMetric: string;
  summary: LocalizedText;
  reportUrl: string;
  notebookUrl: string;
}

export interface ArchiveRepoItem {
  name: string;
  title: LocalizedText;
  description: LocalizedText;
  language: string;
  stars: number;
  url: string;
  tags: string[];
}

export interface TimelineEntry {
  id: string;
  kind: "work" | "education";
  role: LocalizedText;
  organization: LocalizedText;
  location: LocalizedText;
  period: LocalizedText;
  current?: boolean;
  bullets: Record<Locale, string[]>;
  tags: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: LocalizedText;
  credentialId: string;
  verifyUrl?: string;
  skills: string[];
}

export interface SkillGroup {
  id: "ai-ml-data" | "backend-web" | "devops-cloud" | "tools";
  label: LocalizedText;
  description: LocalizedText;
  items: {
    name: string;
    detail: LocalizedText;
    level: string;
  }[];
}

export interface SpokenLanguage {
  name: LocalizedText;
  level: LocalizedText;
  code: string;
}

export interface GitHubCommitItem {
  sha: string;
  shortSha: string;
  repoName: string;
  repoUrl: string;
  message: string;
  date: string;
  url: string;
}

export interface GitHubRepoCard {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  pushedAt: string;
}

export interface GitHubContributionDay {
  /** ISO date, UTC (YYYY-MM-DD) */
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubCalendar {
  /** graphql = official profile contribution calendar; rest-commits = public commits aggregated per day */
  source: "graphql" | "rest-commits";
  from: string;
  to: string;
  total: number;
  /** 53 columns (Sunday-first); the last column may be partial */
  weeks: GitHubContributionDay[][];
}

export interface GitHubMonthlyBucket {
  /** YYYY-MM */
  month: string;
  count: number;
  /** true for the current, still-running month */
  partial: boolean;
}

export interface GitHubStreak {
  length: number;
  from: string | null;
  to: string | null;
}

export interface GitHubStats {
  memberSince: string;
  publicRepos: number;
  followers: number;
  following: number;
  totalStars: number;
  totalForks: number;
  activeDays: number;
  rangeDays: number;
  longestStreak: GitHubStreak;
  currentStreak: GitHubStreak;
  busiestDay: { date: string; count: number } | null;
  monthly: GitHubMonthlyBucket[];
  mostActiveRepo: { name: string; url: string; commits: number } | null;
  /** Only available from the GraphQL calendar */
  breakdown: {
    commits: number;
    pullRequests: number;
    issues: number;
    reviews: number;
  } | null;
}

export interface GitHubLiveSnapshot {
  username: string;
  profileUrl: string;
  stats: GitHubStats;
  calendar: GitHubCalendar;
  topLanguages: {
    name: string;
    count: number;
    percentage: number;
    color: string;
  }[];
  topRepos: GitHubRepoCard[];
  recentCommits: GitHubCommitItem[];
  fetchedAt: string;
  /** true when the live API could not be reached and the committed real snapshot is shown */
  isFallback: boolean;
}
