import { test, expect } from "@playwright/test";
import { existsSync } from "node:fs";

const ORIGIN = "http://localhost:4173";

test.describe("Navigation and routes", () => {
	test("intro link scrolls to selected projects", async ({ page }) => {
		await page.goto("/");

		await page.getByRole("link", { name: "build web and mobile apps" }).click();
		await expect(page).toHaveURL(/#projects/);
		await expect(page.locator("#projects")).toBeInViewport();

	});

	test("footer contains controls without links", async ({ page }) => {
		await page.goto("/");
		const footer = page.getByRole("contentinfo");
		await expect(footer.getByRole("button")).toHaveCount(2);
		await expect(footer.getByRole("link")).toHaveCount(0);
	});

	test("/projects loads", async ({ page }) => {
		await page.goto("/projects");
		await expect(page).toHaveURL(/\/projects/);
		await expect(
			page.getByRole("heading", { name: "Projects" }),
		).toBeVisible();
		await expect(
			page.getByRole("heading", { name: "Hoppura: Cosplay Community" }),
		).toBeVisible();
		const miscellaneous = page.getByRole("region", { name: "Miscellaneous" });
		await expect(miscellaneous.getByRole("button", { name: "PowerWise" })).toBeVisible();
		await expect(page.getByRole("link", { name: "Re-Bling" })).toHaveAttribute("href", "/projects/rebling");
		await page.getByRole("button", { name: "iExplore" }).click();
		await expect(page.getByRole("dialog", { name: "iExplore" })).toBeVisible();
		await page.goto("/projects");
		await page.getByRole("link", { name: "Re-Bling" }).click();
		await expect(page).toHaveURL("/projects/rebling");
		await expect(page.getByRole("link", { name: "Website" })).toHaveAttribute("href", "https://rebling.kr/");
	});

	test("the export omits the gear and blog index pages", () => {
		for (const path of ["gear", "blogs"]) {
			expect(existsSync(`out/${path}.html`)).toBe(false);
			expect(existsSync(`out/${path}/index.html`)).toBe(false);
		}
	});

	test("the first article is accessible directly from the homepage", async ({ page }) => {
		await page.goto("/");
		await page.locator("#writing").getByRole("link").click();
		await expect(page).toHaveURL(/\/blogs\/use-ai-dont-get-used-by-ai$/);
		await expect(page.getByRole("heading", { name: "Use AI, Don’t Get Used by AI" })).toBeVisible();
		await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "writing" }).click();
		await expect(page).toHaveURL("/#writing");
		await expect(page.locator("#writing")).toBeInViewport();
	});

	test("/sitemap.xml lists the site routes", async ({ request }) => {
		const res = await request.get(`/sitemap.xml`);
		expect(res.ok()).toBeTruthy();
		const body = await res.text();
		expect(body).toContain(
			'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		);
		for (const url of [
			"https://kokutaro.dev/",
			"https://kokutaro.dev/projects",
			"https://kokutaro.dev/projects/hoppura",
			"https://kokutaro.dev/projects/philgo",
			"https://kokutaro.dev/projects/rebling",
			"https://kokutaro.dev/blogs/use-ai-dont-get-used-by-ai",
		]) {
			expect(body).toContain(`<loc>${url}</loc>`);
		}
		expect(body).not.toMatch(/\/(?:gear|blogs)<\/loc>/);
	});
});

test.describe("Static export integrity", () => {
	for (const path of ["/", "/projects", "/projects/hoppura", "/projects/philgo", "/projects/rebling", "/blogs/use-ai-dont-get-used-by-ai"]) {
		test(`${path} loads without JS errors or broken same-origin requests`, async ({
			page,
		}) => {
			const problems: string[] = [];
			page.on("pageerror", (err) =>
				problems.push(`pageerror: ${err.message}`),
			);
			page.on("console", (message) => {
				if (message.type() === "error" && /hydrati|hydrated/i.test(message.text())) {
					problems.push(message.text());
				}
			});
			page.on("response", (res) => {
				if (
					res.status() >= 400 &&
					res.url().startsWith(ORIGIN)
				) {
					problems.push(`${res.status()} ${res.url()}`);
				}
			});

			await page.goto(path);
			await expect(page.locator("main")).toBeVisible();
			if (path !== "/") {
				await expect(page.getByRole("banner")).toHaveCSS("max-width", "1200px");
			}
			if (path.startsWith("/blogs/")) {
				await expect(page.getByRole("main")).toHaveCSS("max-width", "832px");
				const quote = page.locator("blockquote");
				const selection = await quote.evaluate(
					(element) => getComputedStyle(element, "::selection").backgroundColor,
				);
				await expect(quote).toHaveCSS("border-left-color", selection);
			}
			// Let deferred loads (sounds, images) settle before asserting.
			await page.waitForTimeout(1500);

			expect(problems).toEqual([]);
		});
	}
});
