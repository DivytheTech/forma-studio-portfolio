// Captures the portfolio screenshots into portfolio-assets/.
// Start the site first (`npm run build && npm run start`), then:
//   npm run screenshots            (uses http://localhost:3000)
//   BASE_URL=http://localhost:3210 npm run screenshots
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
const OUT = path.join(process.cwd(), "portfolio-assets");

const desktop = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 };
const mobile = {
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
};

const shots = [
  { file: "01-home-desktop.png", url: "/", device: desktop },
  { file: "02-home-desktop-full.png", url: "/", device: desktop, fullPage: true },
  { file: "03-home-mobile.png", url: "/", device: mobile },
  { file: "04-home-mobile-full.png", url: "/", device: mobile, fullPage: true },
  { file: "05-projects-gallery-desktop.png", url: "/projects", device: desktop, scrollTo: 330 },
  { file: "06-projects-gallery-desktop-full.png", url: "/projects", device: desktop, fullPage: true },
  { file: "07-project-detail-desktop.png", url: "/projects/bamboo-court-house", device: desktop },
  { file: "08-project-detail-desktop-full.png", url: "/projects/bamboo-court-house", device: desktop, fullPage: true },
  { file: "09-project-detail-mobile.png", url: "/projects/terrace-library", device: mobile },
  { file: "10-contact-desktop.png", url: "/contact", device: desktop },
  { file: "11-contact-mobile.png", url: "/contact", device: mobile },
  { file: "12-mobile-menu.png", url: "/projects", device: mobile, openMenu: true },
];

/** Scroll the whole page so lazy images load and scroll reveals settle, then return to `y`. */
async function settle(page, y = 0) {
  await page.evaluate(async () => {
    const step = window.innerHeight / 2;
    for (let pos = 0; pos < document.body.scrollHeight; pos += step) {
      window.scrollTo(0, pos);
      await new Promise((resolve) => setTimeout(resolve, 120));
    }
  });
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => Promise.all([...document.images].map((img) => img.decode().catch(() => undefined))));
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await page.waitForTimeout(1400);
}

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();

for (const shot of shots) {
  const context = await browser.newContext(shot.device);
  const page = await context.newPage();
  await page.goto(new URL(shot.url, BASE_URL).toString(), { waitUntil: "networkidle" });
  await settle(page, shot.scrollTo ?? 0);
  if (shot.openMenu) {
    await page.getByRole("button", { name: "Menu" }).click();
    await page.waitForTimeout(1200);
  }
  await page.screenshot({ path: path.join(OUT, shot.file), fullPage: Boolean(shot.fullPage) });
  console.log(`saved ${shot.file}`);
  await context.close();
}

await browser.close();
