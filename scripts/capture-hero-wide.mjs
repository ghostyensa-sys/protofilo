import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const BASE = process.env.BASE_URL || "http://127.0.0.1:3456";
const OUT = "/opt/cursor/artifacts";

await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ headless: true });

async function shot({ locale, viewport, hoverLabel, file }) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    colorScheme: "dark",
  });
  const page = await context.newPage();
  await page.goto(`${BASE}/${locale}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);

  await page.evaluate(() => {
    document.documentElement.classList.add("dark");
  });

  await page.addStyleTag({
    content: `
      .constellation-orb--float { animation: none !important; }
      * { scroll-behavior: auto !important; }
    `,
  });

  if (hoverLabel) {
    const orb = page.getByRole("button", { name: hoverLabel, exact: true });
    await orb.waitFor({ state: "visible", timeout: 10000 });
    const box = await orb.boundingBox();
    if (!box) throw new Error(`No box for ${hoverLabel}`);
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await orb.hover({ force: true });
    await orb.focus();
    await page.waitForTimeout(500);
    const pillVisible = await page
      .locator(".constellation-pill")
      .filter({ hasText: hoverLabel })
      .count();
    console.log(file, "pill count:", pillVisible, "at", box);
  } else {
    await page.waitForTimeout(400);
  }

  // Geometry sanity: copy leading, portrait trailing, icons in middle
  const metrics = await page.evaluate(() => {
    const copy = document.querySelector(".hero-zone-leading");
    const portrait = document.querySelector(
      '.hero-mirage img[src*="mirage-hero-cutout"]',
    );
    const orbs = [...document.querySelectorAll(".constellation-orb")];
    const copyBox = copy?.getBoundingClientRect();
    const portraitBox = portrait?.getBoundingClientRect();
    const rtl = document.documentElement.dir === "rtl";
    const orbBoxes = orbs.map((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.x, y: r.y, w: r.width, h: r.height, cx: r.x + r.width / 2 };
    });
    return {
      rtl,
      copy: copyBox
        ? { x: copyBox.x, y: copyBox.y, w: copyBox.width, h: copyBox.height }
        : null,
      portrait: portraitBox
        ? {
            x: portraitBox.x,
            y: portraitBox.y,
            w: portraitBox.width,
            h: portraitBox.height,
          }
        : null,
      orbCount: orbs.length,
      orbBoxes,
      vw: window.innerWidth,
    };
  });
  console.log(file, "metrics:", JSON.stringify(metrics, null, 2));

  await page.screenshot({
    path: `${OUT}/${file}`,
    clip: { x: 0, y: 0, width: viewport.width, height: viewport.height },
  });
  await context.close();
  console.log("wrote", file);
}

await shot({
  locale: "en",
  viewport: { width: 1920, height: 1080 },
  file: "hero-en-1920.png",
});

await shot({
  locale: "ar",
  viewport: { width: 1920, height: 1080 },
  file: "hero-ar-1920.png",
});

await shot({
  locale: "en",
  viewport: { width: 1440, height: 900 },
  hoverLabel: "Figma",
  file: "hero-en-1440-hover.png",
});

await browser.close();
console.log("done");
