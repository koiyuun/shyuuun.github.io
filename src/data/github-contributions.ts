import type { ContributionDay } from "@/components/github-heat-map";
import { GITHUB_PROFILE } from "@/constants";

const username = new URL(GITHUB_PROFILE).pathname.split("/")[1];
const calendarUrl = `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`;
const dayMilliseconds = 86_400_000;
const cacheTtlMilliseconds = 60 * 60 * 1000;
const cacheKey = `github-contributions:v1:${username}`;

export type ContributionCalendar = readonly [ContributionDay, ...ContributionDay[]];

function isContributionDay(value: unknown): value is ContributionDay {
  if (!value || typeof value !== "object") return false;
  if (!("date" in value) || !("count" in value) || !("level" in value)) return false;

  const { date, count, level } = value;
  return (
    typeof date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    typeof count === "number" &&
    Number.isSafeInteger(count) &&
    count >= 0 &&
    (level === 0 || level === 1 || level === 2 || level === 3 || level === 4) &&
    (count === 0) === (level === 0)
  );
}

function parseCalendar(payload: unknown): ContributionCalendar {
  if (!payload || typeof payload !== "object" || !("contributions" in payload)) {
    throw new Error("Response does not contain a contribution calendar.");
  }
  const { contributions } = payload;
  if (!Array.isArray(contributions) || !contributions.every(isContributionDay)) {
    throw new Error("Response contains invalid daily contribution counts.");
  }

  const days = contributions.toSorted((first, second) => first.date.localeCompare(second.date));
  const [first, ...rest] = days;
  const start = first ? Date.parse(first.date) : NaN;
  if (
    !first ||
    days.length < 365 ||
    days.length > 374 ||
    days.some((day, index) => Date.parse(day.date) !== start + index * dayMilliseconds)
  ) {
    throw new Error("Response does not contain a full year of daily counts.");
  }
  return [first, ...rest];
}

function readCachedCalendar(): ContributionCalendar | null {
  try {
    const entry = localStorage.getItem(cacheKey);
    if (!entry) return null;
    const cached: unknown = JSON.parse(entry);
    if (!cached || typeof cached !== "object" || !("savedAt" in cached)) return null;
    const { savedAt } = cached;
    const now = Date.now();
    if (typeof savedAt !== "number" || savedAt > now || now - savedAt >= cacheTtlMilliseconds) return null;
    return parseCalendar(cached);
  } catch {
    return null;
  }
}

export async function fetchGitHubContributions(signal: AbortSignal): Promise<ContributionCalendar> {
  const cached = readCachedCalendar();
  if (cached) return cached;

  const response = await fetch(calendarUrl, {
    cache: "no-store",
    signal: AbortSignal.any([signal, AbortSignal.timeout(10_000)]),
  });
  if (!response.ok) throw new Error(`GitHub contribution API returned HTTP ${response.status}.`);
  const contributions = parseCalendar(await response.json());
  signal.throwIfAborted();
  try {
    localStorage.setItem(cacheKey, JSON.stringify({ savedAt: Date.now(), contributions }));
  } catch {
    // A blocked browser cache should not prevent displaying fresh data.
  }
  return contributions;
}
