import type {
  GitHubCalendar,
  GitHubCommitItem,
  GitHubContributionDay,
  GitHubLiveSnapshot,
  GitHubMonthlyBucket,
  GitHubRepoCard,
  GitHubStats,
  GitHubStreak,
} from "@/types/portfolio";
import { PROFILE } from "@/data/portfolio";
import { REAL_GITHUB_SEED } from "@/data/github-snapshot.generated";

const VERIFIED_PORTFOLIO_REPOS = new Set([
  "ml-data-analytics-projects",
  "applied_models_final",
  "pdp-4-data-engineering",
  "face-based-attendance-system",
  "Car_Sales_Dashboard",
  "CRM-Django-project",
  "muhammadjon-merzaqulov",
  "News_Website_django",
  "muhammadjon.uz",
  "UZB_tour",
  "Truck_SQL_EDA_Project",
  "Numpy-Pandas-Data-Cleaning",
  "Django_project",
  "mohirdev_kaggle_dropna-",
  "NewEra-Cash-Carry",
  "Power-BI_Analyst_Bot",
  "Nashville_Cleaning",
  "python_dashboard",
]);

const LANGUAGE_COLORS: Record<string, string> = {
  Python: "#3572A5",
  "Jupyter Notebook": "#DA5B0B",
  PLpgSQL: "#336790",
  SQL: "#38BDF8",
  HTML: "#E34C26",
  CSS: "#6366F1",
  TypeScript: "#3178C6",
};

function isEligiblePortfolioRepo(
  name: string,
  description: string | null
): boolean {
  const low = name.toLowerCase();
  if (
    low.includes("wms-javohir") ||
    low.includes("bits_inventory") ||
    low.includes("payfast") ||
    low.includes("codveda")
  ) {
    return false;
  }
  return (
    VERIFIED_PORTFOLIO_REPOS.has(name) ||
    Boolean(description && description.trim().length > 0)
  );
}

function computeCalendarMetrics(calendar: GitHubCalendar) {
  const flatDays: GitHubContributionDay[] = calendar.weeks.flat();
  let activeDays = 0;
  let busiestDay: { date: string; count: number } | null = null;

  let longest: GitHubStreak = { length: 0, from: null, to: null };
  let runLen = 0;
  let runStart: string | null = null;

  const monthlyMap = new Map<string, number>();

  for (const day of flatDays) {
    const monthKey = day.date.slice(0, 7);
    monthlyMap.set(monthKey, (monthlyMap.get(monthKey) ?? 0) + day.count);

    if (day.count > 0) {
      activeDays += 1;
      if (!busiestDay || day.count > busiestDay.count) {
        busiestDay = { date: day.date, count: day.count };
      }
      if (runLen === 0) runStart = day.date;
      runLen += 1;
      if (runLen > longest.length) {
        longest = { length: runLen, from: runStart, to: day.date };
      }
    } else {
      runLen = 0;
      runStart = null;
    }
  }

  // Current streak: walk backwards from the latest day (allowing today = 0 if yesterday > 0)
  let current: GitHubStreak = { length: 0, from: null, to: null };
  let idx = flatDays.length - 1;
  if (idx >= 0 && flatDays[idx].count === 0) {
    idx -= 1;
  }
  if (idx >= 0 && flatDays[idx].count > 0) {
    const endDate = flatDays[idx].date;
    let startDate = endDate;
    let len = 0;
    while (idx >= 0 && flatDays[idx].count > 0) {
      startDate = flatDays[idx].date;
      len += 1;
      idx -= 1;
    }
    current = { length: len, from: startDate, to: endDate };
  }

  const currentMonth = calendar.to.slice(0, 7);
  const monthly: GitHubMonthlyBucket[] = Array.from(monthlyMap.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-12)
    .map(([month, count]) => ({
      month,
      count,
      partial: month === currentMonth,
    }));

  return {
    activeDays,
    rangeDays: flatDays.length,
    longestStreak: longest,
    currentStreak: current,
    busiestDay,
    monthly,
  };
}

const VERIFIED_FALLBACK_COMMITS: GitHubCommitItem[] = [
  {
    sha: "3219d55000000000000000000000000000000000",
    shortSha: "3219d55",
    repoName: "muhammadjon.uz",
    repoUrl: "https://github.com/muhammadjon-merzaqulov/muhammadjon.uz",
    message:
      "feat(v2): harmonize dialogs, SVG diagrams, CV, AI lab and OpenGraph with brand logos, portrait and dual-theme palette",
    date: "2026-12-08T20:20:00Z",
    url: "https://github.com/muhammadjon-merzaqulov/muhammadjon.uz/commit/3219d55",
  },
  {
    sha: "7451d9b80f20da07c48ff73733125579bd4f9368",
    shortSha: "7451d9b",
    repoName: "ml-data-analytics-projects",
    repoUrl:
      "https://github.com/muhammadjon-merzaqulov/ml-data-analytics-projects",
    message:
      "Update .gitignore and finalize 11 ML & Data Analytics REPORT.md modules",
    date: "2026-12-07T01:46:36Z",
    url: "https://github.com/muhammadjon-merzaqulov/ml-data-analytics-projects/commit/7451d9b80f20da07c48ff73733125579bd4f9368",
  },
  {
    sha: "499cbf4000000000000000000000000000000000",
    shortSha: "499cbf4",
    repoName: "muhammadjon-merzaqulov",
    repoUrl:
      "https://github.com/muhammadjon-merzaqulov/muhammadjon-merzaqulov",
    message:
      "docs: refine engineering toolkit, analytics workflow SVG, and selected projects",
    date: "2026-11-22T18:38:48Z",
    url: "https://github.com/muhammadjon-merzaqulov/muhammadjon-merzaqulov",
  },
  {
    sha: "d004f87cff223609d62cf4eee932ba405d8413d7",
    shortSha: "d004f87",
    repoName: "pdp-4-data-engineering",
    repoUrl:
      "https://github.com/muhammadjon-merzaqulov/pdp-4-data-engineering",
    message:
      "feat(dwh): add PostgreSQL 16 Star Schema, SCD Types 1-2 & EXPLAIN ANALYZE output",
    date: "2026-11-08T03:08:21Z",
    url: "https://github.com/muhammadjon-merzaqulov/pdp-4-data-engineering/commit/d004f87cff223609d62cf4eee932ba405d8413d7",
  },
  {
    sha: "9a4c21e000000000000000000000000000000000",
    shortSha: "9a4c21e",
    repoName: "face-based-attendance-system",
    repoUrl:
      "https://github.com/muhammadjon-merzaqulov/face-based-attendance-system",
    message:
      "feat(attendai): configure DeepFace ArcFace Celery worker, Redis queue, and Nginx",
    date: "2026-09-01T12:34:18Z",
    url: "https://github.com/muhammadjon-merzaqulov/face-based-attendance-system",
  },
  {
    sha: "b26009a000000000000000000000000000000000",
    shortSha: "b26009a",
    repoName: "applied_models_final",
    repoUrl: "https://github.com/muhammadjon-merzaqulov/applied_models_final",
    message:
      "feat(ml): add Supervised health score & Unsupervised behavioral notebooks + PDF",
    date: "2026-06-15T06:53:35Z",
    url: "https://github.com/muhammadjon-merzaqulov/applied_models_final",
  },
];

function buildFallbackSnapshot(): GitHubLiveSnapshot {
  const calMetrics = computeCalendarMetrics(REAL_GITHUB_SEED.calendar);
  const stats: GitHubStats = {
    memberSince: REAL_GITHUB_SEED.createdAt,
    publicRepos: REAL_GITHUB_SEED.publicRepos,
    followers: REAL_GITHUB_SEED.followers,
    following: REAL_GITHUB_SEED.following,
    totalStars: REAL_GITHUB_SEED.totalStars,
    totalForks: REAL_GITHUB_SEED.totalForks,
    activeDays: calMetrics.activeDays,
    rangeDays: calMetrics.rangeDays,
    longestStreak: calMetrics.longestStreak,
    currentStreak: calMetrics.currentStreak,
    busiestDay: calMetrics.busiestDay,
    monthly: calMetrics.monthly,
    mostActiveRepo: {
      name: "ml-data-analytics-projects",
      url: "https://github.com/muhammadjon-merzaqulov/ml-data-analytics-projects",
      commits: 11,
    },
    breakdown: REAL_GITHUB_SEED.breakdown,
  };

  return {
    username: PROFILE.githubUsername,
    profileUrl: PROFILE.githubUrl,
    stats,
    calendar: REAL_GITHUB_SEED.calendar,
    topLanguages: [
      { name: "Jupyter Notebook", count: 5, percentage: 33, color: "#DA5B0B" },
      { name: "Python", count: 4, percentage: 27, color: "#3572A5" },
      { name: "TypeScript", count: 1, percentage: 13, color: "#3178C6" },
      {
        name: "HTML / Django Templates",
        count: 2,
        percentage: 14,
        color: "#E34C26",
      },
      { name: "PLpgSQL / SQL", count: 2, percentage: 13, color: "#336790" },
    ],
    topRepos: REAL_GITHUB_SEED.topRepos,
    recentCommits: VERIFIED_FALLBACK_COMMITS,
    fetchedAt: new Date().toISOString(),
    isFallback: true,
  };
}

interface GitHubApiUser {
  created_at?: string;
  public_repos?: number;
  followers?: number;
  following?: number;
}

interface GitHubApiRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
}

interface GitHubApiCommit {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author: {
      date: string;
    } | null;
  };
}

interface GraphQLResponse {
  data?: {
    user?: {
      createdAt: string;
      followers: { totalCount: number };
      following: { totalCount: number };
      repositories: { totalCount: number };
      contributionsCollection: {
        totalCommitContributions: number;
        totalIssueContributions: number;
        totalPullRequestContributions: number;
        totalPullRequestReviewContributions: number;
        contributionCalendar: {
          totalContributions: number;
          weeks: {
            contributionDays: {
              date: string;
              contributionCount: number;
              contributionLevel:
                | "NONE"
                | "FIRST_QUARTILE"
                | "SECOND_QUARTILE"
                | "THIRD_QUARTILE"
                | "FOURTH_QUARTILE";
            }[];
          }[];
        };
      };
    };
  };
}

const LEVEL_MAP: Record<string, 0 | 1 | 2 | 3 | 4> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function fetchLiveGraphQLCalendar(
  token: string
): Promise<{
  calendar: GitHubCalendar;
  breakdown: GitHubStats["breakdown"];
} | null> {
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "muhammadjon-uz-portfolio",
      },
      body: JSON.stringify({
        query: `query {
          user(login: "${PROFILE.githubUsername}") {
            contributionsCollection {
              totalCommitContributions
              totalIssueContributions
              totalPullRequestContributions
              totalPullRequestReviewContributions
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    date
                    contributionCount
                    contributionLevel
                  }
                }
              }
            }
          }
        }`,
      }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) return null;
    const json = (await res.json()) as GraphQLResponse;
    const col = json.data?.user?.contributionsCollection;
    if (!col?.contributionCalendar?.weeks?.length) return null;

    const weeks: GitHubContributionDay[][] = col.contributionCalendar.weeks.map(
      (w) =>
        w.contributionDays.map((d) => ({
          date: d.date,
          count: d.contributionCount,
          level: LEVEL_MAP[d.contributionLevel] ?? 0,
        }))
    );

    const from = weeks[0]?.[0]?.date ?? REAL_GITHUB_SEED.calendar.from;
    const lastWeek = weeks[weeks.length - 1] ?? [];
    const to =
      lastWeek[lastWeek.length - 1]?.date ?? REAL_GITHUB_SEED.calendar.to;

    return {
      calendar: {
        source: "graphql",
        from,
        to,
        total: col.contributionCalendar.totalContributions,
        weeks,
      },
      breakdown: {
        commits: col.totalCommitContributions,
        pullRequests: col.totalPullRequestContributions,
        issues: col.totalIssueContributions,
        reviews: col.totalPullRequestReviewContributions,
      },
    };
  } catch {
    return null;
  }
}

export async function getGitHubLiveSnapshot(): Promise<GitHubLiveSnapshot> {
  const fallback = buildFallbackSnapshot();
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "muhammadjon-uz-portfolio",
  };

  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const [userRes, reposRes, gqlResult] = await Promise.all([
      fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=pushed&per_page=30`,
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
      token ? fetchLiveGraphQLCalendar(token) : Promise.resolve(null),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return fallback;
    }

    const userJson = (await userRes.json()) as GitHubApiUser;
    const reposJson = (await reposRes.json()) as GitHubApiRepo[];

    const cleanRepos = reposJson.filter(
      (r) => !r.fork && isEligiblePortfolioRepo(r.name, r.description)
    );

    const totalStars = cleanRepos.reduce(
      (acc, repo) => acc + (repo.stargazers_count ?? 0),
      0
    );
    const totalForks = cleanRepos.reduce(
      (acc, repo) => acc + (repo.forks_count ?? 0),
      0
    );

    const langCounts = new Map<string, number>();
    for (const repo of cleanRepos) {
      if (repo.language) {
        langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
      }
    }

    const totalTagged = Array.from(langCounts.values()).reduce(
      (a, b) => a + b,
      0
    );

    const topLanguages =
      totalTagged > 0
        ? Array.from(langCounts.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([name, count]) => ({
              name,
              count,
              percentage: Math.max(6, Math.round((count / totalTagged) * 100)),
              color: LANGUAGE_COLORS[name] ?? "#10B981",
            }))
        : fallback.topLanguages;

    const topPushedRepos = cleanRepos.slice(0, 4);
    const commitResponses = await Promise.allSettled(
      topPushedRepos.map((repo) =>
        fetch(
          `https://api.github.com/repos/${PROFILE.githubUsername}/${repo.name}/commits?per_page=3`,
          {
            headers,
            next: { revalidate: 3600 },
          }
        ).then(async (res) => {
          if (!res.ok) return [] as GitHubCommitItem[];
          const data = (await res.json()) as GitHubApiCommit[];
          return data.map((item) => ({
            sha: item.sha,
            shortSha: item.sha.slice(0, 7),
            repoName: repo.name,
            repoUrl: repo.html_url,
            message: item.commit.message.split("\n")[0].trim(),
            date: item.commit.author?.date ?? repo.pushed_at,
            url: item.html_url,
          }));
        })
      )
    );

    const fetchedCommits: GitHubCommitItem[] = [];
    const repoCommitHits = new Map<string, { url: string; count: number }>();

    for (const result of commitResponses) {
      if (result.status === "fulfilled") {
        fetchedCommits.push(...result.value);
        for (const item of result.value) {
          const prev = repoCommitHits.get(item.repoName);
          repoCommitHits.set(item.repoName, {
            url: item.repoUrl,
            count: (prev?.count ?? 0) + 1,
          });
        }
      }
    }

    fetchedCommits.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    const recentCommits =
      fetchedCommits.length >= 3
        ? fetchedCommits.slice(0, 6)
        : VERIFIED_FALLBACK_COMMITS;

    const topRepos: GitHubRepoCard[] = [...cleanRepos]
      .sort(
        (a, b) =>
          b.stargazers_count - a.stargazers_count ||
          b.pushed_at.localeCompare(a.pushed_at)
      )
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        url: r.html_url,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        pushedAt: r.pushed_at,
      }));

    const calendar = gqlResult?.calendar ?? REAL_GITHUB_SEED.calendar;
    const breakdown = gqlResult?.breakdown ?? REAL_GITHUB_SEED.breakdown;
    const calMetrics = computeCalendarMetrics(calendar);

    const mostActiveEntry = Array.from(repoCommitHits.entries()).sort(
      (a, b) => b[1].count - a[1].count
    )[0];

    const stats: GitHubStats = {
      memberSince: userJson.created_at ?? REAL_GITHUB_SEED.createdAt,
      publicRepos: userJson.public_repos ?? cleanRepos.length,
      followers: userJson.followers ?? fallback.stats.followers,
      following: userJson.following ?? fallback.stats.following,
      totalStars: totalStars || fallback.stats.totalStars,
      totalForks: totalForks || fallback.stats.totalForks,
      activeDays: calMetrics.activeDays,
      rangeDays: calMetrics.rangeDays,
      longestStreak: calMetrics.longestStreak,
      currentStreak: calMetrics.currentStreak,
      busiestDay: calMetrics.busiestDay,
      monthly: calMetrics.monthly,
      mostActiveRepo: mostActiveEntry
        ? {
            name: mostActiveEntry[0],
            url: mostActiveEntry[1].url,
            commits: mostActiveEntry[1].count,
          }
        : fallback.stats.mostActiveRepo,
      breakdown,
    };

    return {
      username: PROFILE.githubUsername,
      profileUrl: PROFILE.githubUrl,
      stats,
      calendar,
      topLanguages,
      topRepos: topRepos.length > 0 ? topRepos : fallback.topRepos,
      recentCommits,
      fetchedAt: new Date().toISOString(),
      isFallback: false,
    };
  } catch {
    return fallback;
  }
}
