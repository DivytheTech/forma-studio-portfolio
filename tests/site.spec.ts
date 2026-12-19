import { expect, test, type Page } from "@playwright/test";

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1440) < 768;

async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
}

test.describe("pages", () => {
  const pages = [
    { path: "/", heading: /Architecture\s*for the long view/ },
    { path: "/projects", heading: "Projects" },
    { path: "/projects/kade-apartment", heading: "Kade Apartment" },
    { path: "/about", heading: /A small studio for careful buildings/ },
    { path: "/services", heading: /./ },
    { path: "/contact", heading: "Start a conversation" },
    { path: "/credits", heading: /./ },
  ];

  for (const { path, heading } of pages) {
    test(`${path} renders one h1, a title and no broken images`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));

      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toHaveText(heading);
      await expect(page).toHaveTitle(/FORMA Studio/);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute("content", /opengraph-image/);

      // Bring every lazy image into view, then check none failed to decode.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
          window.scrollTo(0, y);
          await new Promise((resolve) => setTimeout(resolve, 60));
        }
      });
      await page.waitForLoadState("networkidle");
      const broken = await page.evaluate(() =>
        [...document.images].filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.src),
      );
      expect(broken).toEqual([]);
      await expectNoHorizontalOverflow(page);
      expect(errors).toEqual([]);
    });
  }

  test("unknown routes show the custom 404 page", async ({ page }) => {
    const response = await page.goto("/drawings/that-do-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page is not on the drawings");
    await page.getByRole("link", { name: "Browse projects" }).click();
    await expect(page).toHaveURL(/\/projects$/);
  });

  test("unknown project slugs show the 404 page and are not indexed", async ({ page }) => {
    // The project page streams behind <Suspense>, so per Next.js 16 docs the status may stay 200
    // once streaming has begun; Next.js then marks the response noindex instead.
    const response = await page.goto("/projects/not-a-project");
    expect([200, 404]).toContain(response?.status());
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page is not on the drawings");
    if (response?.status() === 200) {
      await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
    }
  });
});

test.describe("navigation", () => {
  test("primary navigation reaches every section", async ({ page }) => {
    await page.goto("/");
    for (const name of ["Projects", "Services", "About", "Contact"]) {
      if (isMobile(page)) {
        await page.getByRole("button", { name: "Menu" }).click();
        await page.getByRole("dialog").getByRole("link", { name, exact: true }).click();
        await expect(page.getByRole("dialog")).toBeHidden();
      } else {
        await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name, exact: true }).click();
      }
      await expect(page).toHaveURL(new RegExp(`/${name.toLowerCase()}$`));
      // Previously visited pages stay mounted but hidden (React Activity), so query by role.
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    }
  });

  test("project pages link onward to the next project", async ({ page }) => {
    await page.goto("/projects/hollow-field-retreat");
    const next = page.getByRole("link", { name: /Next project/ });
    await next.scrollIntoViewIfNeeded();
    await next.click();
    await expect(page).toHaveURL(/\/projects\/kade-apartment$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Kade Apartment");
  });

  test("skip link moves focus to the main content", async ({ page, browserName }) => {
    test.skip(isMobile(page) || browserName !== "chromium", "Keyboard check runs on desktop");
    await page.goto("/about");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main#main")).toBeFocused();
  });
});

test.describe("mobile menu", () => {
  test.beforeEach(({ page }) => {
    test.skip(!isMobile(page), "The menu button only exists below the md breakpoint");
  });

  test("opens as a modal dialog, traps focus and closes with Escape", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Menu" });
    await toggle.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("html")).toHaveAttribute("data-scroll-locked", "");

    // Focus stays inside the dialog when tabbing past the last link.
    for (let i = 0; i < 12; i++) await page.keyboard.press("Tab");
    const focusInside = await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'));
    expect(focusInside).toBe(true);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(toggle).toBeFocused();
    await expect(page.locator("html")).not.toHaveAttribute("data-scroll-locked", "");
  });
});

test.describe("project filters", () => {
  test("filtering updates the list and announces the result", async ({ page }) => {
    await page.goto("/projects");
    const list = page.getByRole("list", { name: "Projects" });
    await expect(list.getByRole("heading", { level: 2 })).toHaveCount(5);

    const residential = page.getByRole("button", { name: /^Residential/ });
    await residential.click();
    await expect(residential).toHaveAttribute("aria-pressed", "true");
    await expect(list.getByRole("heading", { level: 2 })).toHaveText(["Kade Apartment", "Bamboo Court House"]);
    await expect(page.getByRole("status")).toHaveText(/Showing 2 residential projects/);

    await page.getByRole("button", { name: /^Cultural/ }).click();
    await expect(list.getByRole("heading", { level: 2 })).toHaveText(["Terrace Library", "Hall Nine"]);

    await page.getByRole("button", { name: /^All/ }).click();
    await expect(list.getByRole("heading", { level: 2 })).toHaveCount(5);
  });
});

test.describe("contact form", () => {
  test("states clearly that it is a demonstration", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.getByText("Demonstration form.")).toBeVisible();
    await expect(page.getByText("Nothing is sent, stored or shared.")).toBeVisible();
  });

  test("blocks an empty submission and lists the problems", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Check and send enquiry" }).click();

    // Next.js also renders an (empty) route announcer with role="alert".
    const summary = page.getByRole("alert").filter({ hasText: "need attention" });
    await expect(summary).toBeFocused();
    await expect(summary).toContainText("4 fields need attention");
    await expect(page.getByLabel("Name")).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByLabel("Email")).toHaveAttribute("aria-invalid", "true");

    // Summary links jump to the field.
    await summary.getByRole("link").first().click();
    await expect(page.getByLabel("Name")).toBeFocused();
  });

  test("validates the email format on blur", async ({ page }) => {
    await page.goto("/contact");
    const email = page.getByLabel("Email");
    await email.fill("ana@example");
    await email.blur();
    await expect(page.getByText("Enter an email address in the format name@example.com.")).toBeVisible();
    await email.fill("ana@example.com");
    await expect(page.getByText("Enter an email address in the format name@example.com.")).toBeHidden();
  });

  test("a valid enquiry shows the demo confirmation and can be reset", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel("Name").fill("Ana Sousa");
    await page.getByLabel("Email").fill("ana@example.com");
    await page.getByText("Interior design", { exact: true }).click();
    await page.getByLabel(/When would you like to start/).selectOption("6 to 12 months");
    await page
      .getByLabel(/About the project/)
      .fill("Two-bedroom flat on the fourth floor. We would like to open up the kitchen and living room.");
    await page.getByRole("button", { name: "Check and send enquiry" }).click();

    const heading = page.getByRole("heading", { name: "Thank you, Ana" });
    await expect(heading).toBeVisible();
    await expect(heading).toBeFocused();
    await expect(page.getByText(/no message was sent/)).toBeVisible();
    await expect(page.getByText("ana@example.com", { exact: true })).toBeVisible();

    await page.getByRole("button", { name: "Write another enquiry" }).click();
    await expect(page.getByLabel("Name")).toHaveValue("");
  });
});

test.describe("seo files", () => {
  test("sitemap lists every project and robots points to it", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    for (const slug of ["hollow-field-retreat", "kade-apartment", "bamboo-court-house", "terrace-library", "hall-nine"]) {
      expect(sitemap).toContain(`/projects/${slug}</loc>`);
    }
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Sitemap:");
  });

  test("social images render as PNG", async ({ request }) => {
    for (const path of ["/opengraph-image", "/projects/terrace-library/opengraph-image"]) {
      const response = await request.get(path);
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toContain("image/png");
    }
  });
});
