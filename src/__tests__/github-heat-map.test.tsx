import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import GitHubHeatMap, { GitHubContributionGrid } from "@/components/github-heat-map";
import { fallbackContributions } from "@/data/github-contributions-fallback";

function renderCalendar() {
  render(
    <GitHubContributionGrid
      days={[
        { date: "2026-12-16", count: 0, level: 0 },
        { date: "2026-12-17", count: 1, level: 1 },
        { date: "2026-12-18", count: 12, level: 4 },
      ]}
    />,
  );
}

it("reveals the exact count and date for each tile on hover", () => {
  renderCalendar();
  const labels = [
    "0 contributions on Dec 16, 2026",
    "1 contribution on Dec 17, 2026",
    "12 contributions on Dec 18, 2026",
  ];

  for (const label of labels) {
    const tile = screen.getByRole("button", { name: label });
    const [count] = label.split(" ");
    if (count === "0") {
      expect(tile).not.toHaveAttribute("data-contributed");
    } else {
      expect(tile).toHaveAttribute("data-contributed");
    }
    fireEvent.pointerEnter(tile, { pointerType: "mouse" });
    const countLabel = screen.getByText(count, { exact: true });
    expect(countLabel).toBeVisible();
    expect(countLabel.parentElement).toHaveTextContent(label);
    expect(countLabel.parentElement).toHaveAttribute("data-open");
    expect(countLabel.parentElement).toHaveAttribute("data-source", "pointer");
    expect(tile.parentElement).toHaveAttribute("data-dimmed");
    const grid = tile.parentElement!;
    fireEvent.pointerLeave(tile, { pointerType: "mouse", relatedTarget: grid });
    expect(countLabel.parentElement).toHaveAttribute("data-open");
    fireEvent.pointerLeave(grid, { pointerType: "mouse", relatedTarget: grid.parentElement });
    expect(countLabel.parentElement).not.toHaveAttribute("data-open");
    expect(tile.parentElement).not.toHaveAttribute("data-dimmed");
  }
});

it("opens on keyboard focus and activation, navigates by arrow, and dismisses with Escape", async () => {
  const user = userEvent.setup();
  renderCalendar();
  await user.tab();
  expect(screen.getByRole("button", { name: /12 contributions/ })).toHaveFocus();
  expect(screen.getByText("12", { exact: true })).toBeVisible();
  await user.keyboard("{ArrowUp}");
  expect(screen.getByRole("button", { name: /1 contribution/ })).toHaveFocus();
  expect(screen.getByText("1", { exact: true })).toBeVisible();
  await user.keyboard("{Escape}");
  expect(screen.getByText("1", { exact: true }).parentElement).not.toHaveAttribute("data-open");
  await user.keyboard("{Enter}");
  expect(screen.getByText("1", { exact: true }).parentElement).toHaveAttribute("data-open");
});

it("opens when a tile is tapped without hovering first", () => {
  renderCalendar();
  fireEvent.click(screen.getByRole("button", { name: /0 contributions/ }));
  expect(screen.getByText("0", { exact: true }).parentElement).toHaveAttribute("data-source", "tile");
});

it("keeps the fallback calendar when the browser request fails", async () => {
  vi.stubGlobal("localStorage", undefined);
  const fetchMock = vi.fn().mockRejectedValue(new Error("Network unavailable"));
  vi.stubGlobal("fetch", fetchMock);
  try {
    render(<GitHubHeatMap />);
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledOnce());
    expect(screen.getAllByRole("button")).toHaveLength(fallbackContributions.length);
    expect(screen.getByRole("button", { name: /contribution on Dec 14, 2025/ })).toBeVisible();
  } finally {
    vi.unstubAllGlobals();
  }
});
