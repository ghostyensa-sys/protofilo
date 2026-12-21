import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const BASE = process.env.BASE_URL || "http://127.0.0.1:3456";
const OUT = "/opt/cursor/artifacts";

await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ headless: true });

async function shot({
  locale,
  viewport,
  hoverLabel,
  file,
}) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    colorScheme: "dark",
  });
  const page = await context.newPage();
  await page.goto(`${BASE}/${locale}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);

  // Ensure dark mode for hero contrast
  await page.evaluate(() => {
    document.documentElement.classList.add("dark");
  });

  // Pause float animation so hit-targets stay stable for hover capture
  await page.addStyleTag({
    content: `
      .constellation-orb--float { animation: none !important; }
      * { scroll-behavior: auto !important; }
    `,
  });

  const orb = page.getByRole("button", { name: hoverLabel, exact: true });
  await orb.waitFor({ state: "visible", timeout: 10000 });
  const box = await orb.boundingBox();
  if (!box) throw new Error(`No box for ${hoverLabel}`);

  // Force hover state via pointer + focus so brand color + name pill render
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await orb.hover({ force: true });
  await orb.focus();
  await page.waitForTimeout(500);

  const pillVisible = await page
    .locator(".constellation-pill")
    .filter({ hasText: hoverLabel })
    .count();
  console.log(file, "pill count:", pillVisible, "at", box);

  await page.screenshot({
    path: `${OUT}/${file}`,
    clip: { x: 0, y: 0, width: viewport.width, height: viewport.height },
  });
  await context.close();
  console.log("wrote", file);
}

await shot({
  locale: "ar",
  viewport: { width: 1440, height: 900 },
  hoverLabel: "Grok Bot",
  file: "hero-constellation-ar.png",
});

await shot({
  locale: "en",
  viewport: { width: 1440, height: 900 },
  hoverLabel: "Figma",
  file: "hero-constellation-en.png",
});

await shot({
  locale: "ar",
  viewport: { width: 390, height: 844 },
  hoverLabel: "Claude",
  file: "hero-constellation-mobile.png",
});

await browser.close();
console.log("done");
