import { test, expect } from "@playwright/test";

test.describe("Home page", () => {
	test.beforeEach(async ({ page }) => {
		await page.goto("/");
	});

	test("renders hero, identity, and all sections", async ({ page }) => {
		await expect(
			page.getByRole("heading", { name: "Frederick Vigilia" }),
		).toBeVisible();
		await expect(
			page.getByAltText("Illustrated avatar of Fred"),
		).toBeVisible();

		await expect(page.locator("#about")).toBeVisible();
		await expect(page.locator("#projects")).toBeVisible();
		await expect(page.locator("#experience")).toBeVisible();
		await expect(page.locator("#contact")).toHaveCount(0);
	});

	test("renders the condensed bio", async ({ page }) => {
		const about = page.locator("#about");
		await expect(
			about.getByText(/full stack developer based in Manila/),
		).toBeVisible();
	});

	test("configures avatar drag after hydration according to motion preference", async ({ page }) => {
		const sticker = page.getByAltText("Illustrated avatar of Fred").locator("..");
		await expect(sticker).toHaveAttribute("draggable", "false");
		await page.emulateMedia({ reducedMotion: "reduce" });
		await expect(sticker).not.toHaveAttribute("draggable");
	});

	test("renders all selected project cards", async ({ page }) => {
		const projects = page.locator("#projects");
		await expect(
			projects.getByRole("heading", { name: "Hoppura: Cosplay Community" }),
		).toBeVisible();
		await expect(
			projects.getByRole("heading", { name: "Re-Bling" }),
		).toBeVisible();
		await expect(
			projects.getByRole("heading", { name: "Philgo" }),
		).toBeVisible();
	});

	for (const project of [
		{ name: "Hoppura: Cosplay Community", path: "/projects/hoppura", accent: "blue" },
		{ name: "Philgo", path: "/projects/philgo", accent: "purple" },
	]) {
		test(`opens the ${project.name} detail page from its card`, async ({ page }) => {
			await page.locator("#projects").getByRole("link", { name: new RegExp(project.name) }).click();
			await expect(page).toHaveURL(project.path);
			await expect(page.getByRole("banner")).toHaveCSS("max-width", "1200px");
			await expect(page.getByRole("main")).toHaveCSS("max-width", "832px");
			const hero = page.locator("main header");
			await expect(hero).toHaveAttribute("data-c", project.accent);
			await expect(hero.getByRole("heading", { level: 1, name: project.name })).toBeVisible();
			await expect(hero.locator("img")).toHaveCount(0);
			await expect(hero.locator("+ img")).toBeVisible();
			const selection = await page.locator("main section p").first().evaluate(
				(element) => {
					const style = getComputedStyle(element, "::selection");
					return { background: style.backgroundColor, color: style.color };
				},
			);
			await expect(hero).toHaveCSS("background-color", selection.background);
			expect(selection.color).toBe("rgb(255, 255, 255)");
			for (const name of ["About", "Links"]) {
				await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
			}
			const techStack = page.getByRole("heading", { name: "Tech stack" });
			if (project.accent === "blue") {
				await expect(techStack).toHaveCount(0);
				await expect(page.getByRole("heading", { name: "What it does" })).toBeVisible();
				await expect(page.getByText(/September 11, 2026/)).toBeVisible();
				await expect(page.getByText("more than 100 users and counting", { exact: true })).toHaveCSS("font-weight", "700");
				await expect(page.getByRole("link", { name: "Web version" })).toHaveAttribute("href", "https://www.hoppura.com/feed");
			} else {
				await expect(techStack).toBeVisible();
				await expect(page.getByRole("heading", { name: "What I did" })).toBeVisible();
				await expect(page.getByText("Integrated the Philgo API into the app.")).toBeVisible();
			}
			const allProjects = page.getByRole("link", { name: "All projects" });
			await expect(allProjects).toHaveAttribute("href", "/projects");
			await expect(allProjects).toHaveCSS("background-size", "100% 0px");
			const projectLink = page.getByRole("link", { name: project.accent === "blue" ? "Google Play" : "Web version" });
			await expect(projectLink).toHaveCSS("background-size", "100% 2px");
			await projectLink.hover();
			await expect(projectLink).toHaveCSS("background-size", "100% 100%");
		});
	}

	test("links from Other projects to the matching project row", async ({
		page,
	}) => {
		await page.getByRole("region", { name: "Other projects" })
			.getByRole("link", { name: /PowerWise/ }).click();
		await expect(page).toHaveURL(/\/projects#powerwise$/);
		await expect(
			page.locator("#powerwise").getByRole("button", { name: /PowerWise/ }),
		).toBeInViewport();
	});

	test("respects reduced motion on the featured project card", async ({ page }) => {
		await page.emulateMedia({ reducedMotion: "reduce" });
		await page.reload();

		const tile = page.locator("#projects").getByRole("article").filter({
			has: page.getByRole("heading", { name: "Hoppura: Cosplay Community" }),
		});
		await expect(tile).toHaveCSS("animation-name", "none");
		await expect(tile).toHaveCSS("rotate", "none");
	});
});

test("first visit shows the intro and moves the name and avatar into the sidebar", async ({ page }) => {
	await page.goto("/", { waitUntil: "commit" });

	const introName = page.locator("p").filter({ hasText: /^Frederick Vigilia$/ });
	await expect(introName).toBeVisible();
	await expect(page.getByRole("status", { name: "Loading portfolio" })).toHaveCount(0);
	await page.waitForFunction(() => {
		const groups = document.getAnimations().map((animation) =>
			animation.effect instanceof KeyframeEffect ? animation.effect.pseudoElement : null,
		);
		return groups.includes("::view-transition-group(home-intro-avatar)") &&
			groups.includes("::view-transition-group(home-intro-name)");
	});
	await expect(introName).toBeHidden();
	await expect(page.locator("aside").getByRole("heading", { name: "Frederick Vigilia" })).toBeVisible();
	await expect(page.locator("aside").getByAltText("Illustrated avatar of Fred")).toBeVisible();
	await expect(page.locator("#about p")).toBeHidden();
	await expect(page.getByRole("heading", { name: "Selected projects" })).toBeHidden();
	await expect(page.locator("#about p")).toBeVisible();
	await expect(page.getByRole("heading", { name: "Selected projects" })).toBeVisible();

	await page.reload();
	await expect(introName).toBeHidden();
});

test("reduced motion skips the intro on the first visit", async ({ page }) => {
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.goto("/");

	await expect(page.locator("p").filter({ hasText: /^Frederick Vigilia$/ })).toBeHidden();
	await expect(page.getByRole("heading", { name: "Frederick Vigilia" })).toBeVisible();
});

test("desktop sidebar scrolls with the page until its bottom reaches the viewport", async ({ page }) => {
	await page.setViewportSize({ width: 1280, height: 600 });
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.goto("/");

	const sidebar = page.locator("aside");
	await expect(sidebar).toHaveCSS("overflow-y", "visible");
	const stickyTop = await sidebar.evaluate((element) => parseFloat(getComputedStyle(element).top));
	expect(stickyTop).toBeLessThan(48);

	await page.evaluate(() => window.scrollTo(0, 12));
	await expect.poll(() => sidebar.evaluate((element) => element.getBoundingClientRect().top)).toBe(36);

	await page.evaluate(() => window.scrollTo(0, 300));
	await expect.poll(() => sidebar.evaluate((element) => element.getBoundingClientRect().top)).toBe(stickyTop);
});
