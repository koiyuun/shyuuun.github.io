"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { fetchGitHubContributions, type ContributionCalendar } from "@/data/github-contributions";
import { fallbackContributions } from "@/data/github-contributions-fallback";
import styles from "./github-heat-map.module.css";

export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});
const dayOffsets: Readonly<Partial<Record<string, number>>> = {
  ArrowUp: -1,
  ArrowDown: 1,
  ArrowLeft: -7,
  ArrowRight: 7,
};
const gradientColors = [
  "red", "orange", "yellow", "green", "teal", "blue", "indigo", "purple", "pink",
] as const;

function tileStyle(index: number, startRow: number, lastWeek: number): CSSProperties {
  const week = Math.floor((startRow + index) / 7);
  const position = week / lastWeek * (gradientColors.length - 1);
  const stop = Math.min(Math.floor(position), gradientColors.length - 2);
  return {
    gridRowStart: index === 0 ? startRow + 1 : undefined,
    "--gradient-from": `var(--${gradientColors[stop]})`,
    "--gradient-to": `var(--${gradientColors[stop + 1]})`,
    "--gradient-progress": `${(position - stop) * 100}%`,
  } as CSSProperties;
}
function describeDate(day: ContributionDay): string {
  const unit = day.count === 1 ? "contribution" : "contributions";
  return `${unit} on ${dateFormat.format(new Date(day.date))}`;
}

export default function GitHubHeatMap() {
  const [days, setDays] = useState<ContributionCalendar>(fallbackContributions);

  useEffect(() => {
    const request = new AbortController();
    void fetchGitHubContributions(request.signal).then(
      (latestDays) => {
        if (!request.signal.aborted) setDays(latestDays);
      },
      () => {
        if (!request.signal.aborted) setDays(fallbackContributions);
      },
    );
    return () => request.abort();
  }, []);

  return <GitHubContributionGrid key={`${days[0].date}:${days.at(-1)?.date}`} days={days} />;
}

export function GitHubContributionGrid({ days }: { days: ContributionCalendar }) {
  const headingId = useId();
  const popup = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const tiles = useRef<Array<HTMLButtonElement | null>>([]);
  const [tabIndex, setTabIndex] = useState(days.length - 1);
  const [preview, setPreview] = useState<{ index: number; open: boolean; source: "pointer" | "tile" } | null>(null);
  const startRow = new Date(days[0].date).getUTCDay();
  const lastWeek = Math.max(1, Math.floor((startRow + days.length - 1) / 7));
  const previewDay = preview ? days[preview.index] : null;

  function movePreview(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;
    const viewport = scroller.current?.getBoundingClientRect();
    if (!viewport || !popup.current) return;
    const { style } = popup.current;
    style.setProperty("--anchor-x", `${event.clientX - viewport.left}px`);
    style.setProperty("--anchor-y", `${event.clientY - viewport.top}px`);
    style.setProperty("--viewport-left", `${-viewport.left}px`);
    style.setProperty("--viewport-top", `${-viewport.top}px`);
    style.setProperty("--viewport-right", `${document.documentElement.clientWidth - viewport.left}px`);
  }

  function closePreview() {
    setPreview((current) => current?.open ? { ...current, open: false } : current);
  }

  function showDay(index: number) {
    const viewport = scroller.current?.getBoundingClientRect();
    const tile = tiles.current[index]?.getBoundingClientRect();
    if (!viewport || !tile || !popup.current) return;
    const x = tile.left + tile.width / 2 - viewport.left;
    popup.current.style.setProperty("--anchor-x", `${x}px`);
    popup.current.style.setProperty("--anchor-y", `${tile.top - viewport.top}px`);
    setPreview({ index, source: "tile", open: x >= 0 && x <= viewport.width });
  }

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "Escape") {
      closePreview();
      return;
    }
    const offset = dayOffsets[event.key];
    if (offset === undefined) return;
    event.preventDefault();
    tiles.current[index + offset]?.focus();
  }

  return (
    <section className="content-block" aria-labelledby={headingId}>
      <h2 id={headingId} className="content-heading">GitHub contributions</h2>
      <div className={styles.calendar}>
        <div
          ref={popup}
          className={styles.popup}
          aria-hidden="true"
          data-open={preview?.open ? "" : undefined}
          data-source={preview?.source}
        >
          {previewDay && (
            <>
              <span className={styles.count}>{previewDay.count}</span>{" "}
              <span>{describeDate(previewDay)}</span>
            </>
          )}
        </div>
        <div
          className={styles.scroller}
          ref={scroller}
          onScroll={() => {
            if (preview?.open && preview.source === "tile") showDay(preview.index);
            else closePreview();
          }}
        >
          <div
            className={styles.tiles}
            data-dimmed={preview?.open ? "" : undefined}
            onPointerMove={(event) => {
              if (preview?.open && preview.source === "pointer") movePreview(event);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType !== "touch" && preview?.source === "pointer") closePreview();
            }}
          >
            {days.map((day, index) => (
              <button
                key={day.date}
                ref={(element) => { tiles.current[index] = element; }}
                type="button"
                className={styles.tile}
                style={tileStyle(index, startRow, lastWeek)}
                data-contributed={day.count > 0 ? "" : undefined}
                aria-label={`${day.count} ${describeDate(day)}`}
                tabIndex={tabIndex === index ? 0 : -1}
                onPointerEnter={(event) => {
                  if (event.pointerType === "touch") return;
                  movePreview(event);
                  setPreview({ index, open: true, source: "pointer" });
                }}
                onFocus={() => {
                  setTabIndex(index);
                  if (preview?.source !== "pointer" || !preview.open || preview.index !== index) showDay(index);
                }}
                onBlur={closePreview}
                onClick={(event) => {
                  if (event.detail === 0 || preview?.source !== "pointer" || !preview.open) showDay(index);
                }}
                onKeyDown={(event) => handleKey(event, index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
