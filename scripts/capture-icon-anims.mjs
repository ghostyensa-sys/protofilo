import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const BASE = process.env.BASE_URL || "http://127.0.0.1:3456";
const OUT = "/opt/cursor/artifacts";

await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ headless: true });

async function openPage(viewport, locale = "en") {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    colorScheme: "dark",
  });
  const page = await context.newPage();
  await page.goto(`${BASE}/${locale}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  await page.evaluate(() => {
    document.documentElement.classList.add("dark");
  });
  // Stabilize float for deterministic captures; keep signature anims.
  await page.addStyleTag({
    content: `
      .constellation-orb--float { animation: none !important; }
      * { scroll-behavior: auto !important; }
    `,
  });
  return { context, page };
}

async function shotHero({ locale, viewport, file }) {
  const { context, page } = await openPage(viewport, locale);
  await page.screenshot({
    path: `${OUT}/${file}`,
    clip: { x: 0, y: 0, width: viewport.width, height: viewport.height },
  });
  console.log("wrote", file);
  await context.close();
}

async function hoverAnim({ label, file, viewport, holdMs = 700 }) {
  const { context, page } = await openPage(viewport, "en");
  const orb = page.getByRole("button", { name: label, exact: true });
  await orb.waitFor({ state: "visible", timeout: 10000 });
  const box = await orb.boundingBox();
  if (!box) throw new Error(`No box for ${label}`);

  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await orb.hover({ force: true });
  await orb.focus();
  await page.waitForTimeout(holdMs);

  const playing = await orb.evaluate((el) => {
    const anim = el.querySelector(".brand-anim");
    return anim?.getAttribute("data-playing") === "true";
  });
  console.log(file, "playing:", playing, "box:", box);

  // Tight crop around the constellation middle for mid-anim detail,
  // plus full viewport for layout verification shots requested by name.
  await page.screenshot({
    path: `${OUT}/${file}`,
    clip: { x: 0, y: 0, width: viewport.width, height: viewport.height },
  });
  await context.close();
}

const vp1920 = { width: 1920, height: 1080 };
const vp1440 = { width: 1440, height: 900 };

await shotHero({ locale: "en", viewport: vp1920, file: "hero-en-1920.png" });
await shotHero({ locale: "ar", viewport: vp1920, file: "hero-ar-1920.png" });
await shotHero({ locale: "en", viewport: vp1440, file: "hero-en-1440.png" });

// Mid-animation hover captures
await hoverAnim({
  label: "WhatsApp",
  file: "anim-whatsapp-plus1.png",
  viewport: vp1920,
  holdMs: 750,
});
await hoverAnim({
  label: "Claude Code",
  file: "anim-claude-code-grok.png",
  viewport: vp1920,
  holdMs: 550,
});

// Also hover Grok Bot after Claude Code framing note — capture both mid-stage
{
  const { context, page } = await openPage(vp1920, "en");
  for (const label of ["Claude Code", "Grok Bot"]) {
    const orb = page.getByRole("button", { name: label, exact: true });
    await orb.hover({ force: true });
    await page.waitForTimeout(120);
  }
  // Force-play both via class for a dual mid-frame
  await page.evaluate(() => {
    const force = (name) => {
      const btn = [...document.querySelectorAll("button")].find(
        (b) => b.getAttribute("aria-label") === name,
      );
      if (!btn) return;
      btn.classList.add("constellation-orb--hot", "constellation-orb--playing");
      const anim = btn.querySelector(".brand-anim");
      if (anim) {
        anim.setAttribute("data-playing", "true");
        anim.setAttribute("data-play-key", String(Date.now()));
      }
    };
    force("Claude Code");
    force("Grok Bot");
  });
  await page.waitForTimeout(450);
  await page.screenshot({
    path: `${OUT}/anim-claude-code-grok.png`,
    clip: { x: 0, y: 0, width: 1920, height: 1080 },
  });
  console.log("rewrote anim-claude-code-grok.png with dual force-play");
  await context.close();
}

// Verify grid: force-play a spaced set of icons
{
  const { context, page } = await openPage(vp1920, "en");
  const names = [
    "WhatsApp",
    "Slack",
    "Figma",
    "Vercel",
    "Gemini",
    "Discord",
    "GitHub",
    "Supabase",
  ];
  await page.evaluate((labels) => {
    for (const name of labels) {
      const btn = [...document.querySelectorAll("button")].find(
        (b) => b.getAttribute("aria-label") === name,
      );
      if (!btn) continue;
      btn.classList.add("constellation-orb--playing");
      btn.style.opacity = "1";
      btn.style.filter = "grayscale(0%) brightness(1)";
      const anim = btn.querySelector(".brand-anim");
      if (anim) anim.setAttribute("data-playing", "true");
    }
  }, names);
  await page.waitForTimeout(500);
  await page.screenshot({
    path: `${OUT}/anim-verify-grid.png`,
    clip: { x: 0, y: 0, width: 1920, height: 1080 },
  });
  console.log("wrote anim-verify-grid.png");
  await context.close();
}

await browser.close();
console.log("done");
