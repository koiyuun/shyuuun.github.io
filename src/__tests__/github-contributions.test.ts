import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { fetchGitHubContributions } from "@/data/github-contributions";
import { fallbackContributions } from "@/data/github-contributions-fallback";

beforeEach(() => {
  const entries = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => entries.get(key) ?? null,
    setItem: vi.fn((key: string, value: string) => entries.set(key, value)),
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("requests the latest full year with a 60-minute cache and sorts the API response", async () => {
  const newestDay = { ...fallbackContributions.at(-1)!, count: 8, level: 2 };
  const contributions = [newestDay, ...fallbackContributions.slice(0, -1)];
  const fetchMock = vi.fn().mockImplementation(() => Promise.resolve(Response.json({ contributions })));
  vi.stubGlobal("fetch", fetchMock);
  const savedAt = Date.now();
  const clock = vi.spyOn(Date, "now").mockReturnValue(savedAt);
  const { signal } = new AbortController();

  const calendar = await fetchGitHubContributions(signal);
  expect(calendar.at(-1)).toEqual(newestDay);
  expect(fetchMock).toHaveBeenCalledWith(
    "https://github-contributions-api.jogruber.de/v4/koiyuun?y=last",
    expect.objectContaining({ cache: "no-store" }),
  );

  clock.mockReturnValue(savedAt + 59 * 60_000);
  await expect(fetchGitHubContributions(signal)).resolves.toEqual(calendar);
  expect(fetchMock).toHaveBeenCalledTimes(1);

  clock.mockReturnValue(savedAt + 60 * 60_000);
  await expect(fetchGitHubContributions(signal)).resolves.toEqual(calendar);
  expect(fetchMock).toHaveBeenCalledTimes(2);
});

it("does not cache failed requests or invalid calendars", async () => {
  const fetchMock = vi.fn()
    .mockRejectedValueOnce(new Error("Network unavailable"))
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(Response.json({ contributions: [] }));
  vi.stubGlobal("fetch", fetchMock);
  const { signal } = new AbortController();

  for (let attempt = 0; attempt < 3; attempt++) {
    await expect(fetchGitHubContributions(signal)).rejects.toThrow();
  }
  expect(localStorage.setItem).not.toHaveBeenCalled();
});
