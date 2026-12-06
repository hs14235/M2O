// Records the M2O ad cuts from a demo-mode stack: crisp CDP screencast frames plus a log of
// caption beats and cut ranges (waits to trim). encode-ad.py turns that into an MP4.
// Usage: node record-ad.mjs <demo|teaser> <outDir> [baseUrl]
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "file:///C:/Users/hamex/Desktop/meeting-to-tasks/meeting-to-tasks/frontend/node_modules/playwright/index.mjs";

const [mode = "demo", outDir = "out", base = "http://localhost:8090"] = process.argv.slice(2);
const teaser = mode === "teaser";
// Chrome's screencast ignores deviceScaleFactor, so the window is the full output size and
// the page is zoomed 1.5×: it lays out like 1280×720 (or 720×900) with every pixel real.
const viewport = teaser ? { width: 1080, height: 1350 } : { width: 1920, height: 1080 };
const scale = 1;
const zoom = 1.5;
const framesDir = join(outDir, "frames");
mkdirSync(framesDir, { recursive: true });

const ACCENT = "#5032bb";
const INK = "#251c40";

// Overlays live on <html>, outside the app, so app transitions never move them.
const overlay = ({ accent, ink, teaser }) => {
  const install = () => {
    document.documentElement.style.zoom = "1.5";
    if (document.getElementById("ad-root")) return;
    const root = document.createElement("div");
    root.id = "ad-root";
    root.innerHTML = `
      <style>
        #ad-root { position: fixed; inset: 0; pointer-events: none; z-index: 2147483647; font-family: inherit; }
        #ad-cursor { position: fixed; left: -100px; top: -100px; width: 26px; height: 26px; transform: translate(-3px, -2px);
          filter: drop-shadow(0 3px 6px #0005); transition: transform .12s ease; }
        #ad-cursor.down { transform: translate(-3px, -2px) scale(.86); }
        .ad-ripple { position: fixed; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%;
          border: 3px solid ${accent}; animation: ad-ripple .55s ease-out forwards; }
        @keyframes ad-ripple { to { transform: scale(4.2); opacity: 0; } }
        #ad-caption { position: fixed; left: 50%; bottom: ${teaser ? "12.5%" : "14.5%"}; transform: translate(-50%, 16px);
          max-width: ${teaser ? "88%" : "74%"}; padding: ${teaser ? "16px 22px" : "14px 26px"}; border-radius: 18px;
          background: #fffffff2; color: ${ink}; font-size: ${teaser ? "27px" : "25px"}; font-weight: 700; line-height: 1.28;
          letter-spacing: -.01em; text-align: center; box-shadow: 0 14px 40px #251c4038, 0 0 0 1px #251c4012;
          opacity: 0; transition: opacity .28s ease, transform .28s cubic-bezier(.2,.7,.2,1); }
        #ad-caption.on { opacity: 1; transform: translate(-50%, 0); }
        #ad-caption b { color: ${accent}; }
        #ad-card { position: fixed; inset: 0; display: grid; place-items: center; text-align: center; padding: 8%;
          background: radial-gradient(120% 90% at 20% 10%, #7b5cf0 0%, ${accent} 42%, ${ink} 100%); color: white;
          opacity: 0; transition: opacity .35s ease; }
        #ad-card.on { opacity: 1; }
        #ad-card .mark { display: inline-grid; place-items: center; padding: 14px 18px; border-radius: 22px; background: white;
          box-shadow: 0 16px 40px #0004; margin-bottom: 26px; }
        #ad-card .mark img { height: ${teaser ? "54px" : "48px"}; display: block; }
        #ad-card h1 { margin: 0; font-size: ${teaser ? "52px" : "56px"}; line-height: 1.05; letter-spacing: -.035em; font-weight: 800; }
        #ad-card p { margin: 18px 0 0; font-size: ${teaser ? "25px" : "24px"}; opacity: .9; font-weight: 600; }
        #ad-card .url { display: inline-block; margin-top: 26px; padding: 12px 22px; border-radius: 999px; background: white;
          color: ${accent}; font-weight: 800; font-size: ${teaser ? "22px" : "22px"}; }
        #ad-card small { display: block; margin-top: 18px; font-size: 17px; opacity: .75; font-weight: 600; }
        #ad-card .pop { animation: ad-pop .5s cubic-bezier(.2,.8,.2,1) both; }
        #ad-card .pop:nth-child(2) { animation-delay: .08s; } #ad-card .pop:nth-child(3) { animation-delay: .16s; }
        #ad-card .pop:nth-child(4) { animation-delay: .24s; } #ad-card .pop:nth-child(5) { animation-delay: .32s; }
        @keyframes ad-pop { from { opacity: 0; transform: translateY(18px) scale(.97); } }
      </style>
      <div id="ad-card"></div>
      <div id="ad-caption"></div>
      <svg id="ad-cursor" viewBox="0 0 24 24"><path d="M3 2l17 9.5-7.4 1.6L9.6 21z" fill="white" stroke="${ink}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
    document.documentElement.append(root);
    const cursor = root.querySelector("#ad-cursor");
    addEventListener("mousemove", (e) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
    }, true);
    addEventListener("mousedown", (e) => {
      cursor.classList.add("down");
      const ring = document.createElement("span");
      ring.className = "ad-ripple";
      ring.style.left = e.clientX + "px";
      ring.style.top = e.clientY + "px";
      root.append(ring);
      setTimeout(() => ring.remove(), 600);
    }, true);
    addEventListener("mouseup", () => cursor.classList.remove("down"), true);
    window.__ad = {
      caption(html) {
        const el = root.querySelector("#ad-caption");
        if (!html) return el.classList.remove("on");
        el.classList.remove("on");
        setTimeout(() => { el.innerHTML = html; el.classList.add("on"); }, el.innerHTML ? 180 : 0);
      },
      card(html) {
        const el = root.querySelector("#ad-card");
        if (!html) return el.classList.remove("on");
        el.innerHTML = `<div>${html}</div>`;
        el.classList.add("on");
      },
    };
  };
  if (document.documentElement) install();
  addEventListener("DOMContentLoaded", install);
};

const browser = await chromium.launch();
const context = await browser.newContext({ viewport, deviceScaleFactor: scale, bypassCSP: true, acceptDownloads: true });
await context.addInitScript(overlay, { accent: ACCENT, ink: INK, teaser });
const page = await context.newPage();
const cdp = await context.newCDPSession(page);
const frames = [],
  beats = [],
  cuts = [];
let n = 0;
cdp.on("Page.screencastFrame", async ({ data, metadata, sessionId }) => {
  const file = String(n++).padStart(6, "0") + ".jpg";
  writeFileSync(join(framesDir, file), Buffer.from(data, "base64"));
  frames.push({ file, t: metadata.timestamp });
  await cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
});
const now = () => Date.now() / 1000;
const sleep = (ms) => page.waitForTimeout(ms);
let cutStart = null;
const cut = (on) => {
  if (on && cutStart === null) cutStart = now();
  if (!on && cutStart !== null) {
    cuts.push({ start: cutStart, end: now() });
    cutStart = null;
  }
};
const log = (what) => console.log(`[${(now() - started).toFixed(1)}s] ${what}`);
let started = now();
async function caption(html, hold = 0) {
  log("caption: " + html.replace(/<[^>]+>/g, ""));
  beats.push({ t: now(), kind: "caption", text: html.replace(/<[^>]+>/g, "") });
  await page.evaluate((h) => window.__ad.caption(h), html);
  // The 60 s cut lets each line land before the next action (room for the voiceover).
  if (html && !teaser) await sleep(650);
  if (hold) await sleep(hold);
}
async function card(html, hold = 0) {
  log("card");
  beats.push({ t: now(), kind: "card", text: html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() });
  await page.evaluate((h) => window.__ad.card(h), html);
  if (hold) await sleep(hold);
}
async function glide(locator, { click = true, pause = 120 } = {}) {
  log((click ? "click " : "hover ") + locator);
  await locator.scrollIntoViewIfNeeded({ timeout: 15000 });
  const box = await locator.boundingBox();
  if (!box) throw new Error("no box");
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 22 });
  await sleep(pause);
  if (click) await locator.click();
}
async function busy(fn) {
  cut(true);
  try {
    return await fn();
  } finally {
    cut(false);
  }
}

const mark = `<span class="mark pop"><img src="/brand-mark.png" alt=""></span>`;
const endCard = `${mark}<h1 class="pop">M2O · Meeting to Outcomes</h1>
  <p class="pop">From what was said to what gets done — reviewed, owned, delivered.</p>
  <span class="url pop">Try the live demo · m2o-synthetic-demo.onrender.com</span>
  <small class="pop">Built by Hamza Salahuddin</small>`;

started = now();
await page.goto(base + "/");
await page.mouse.move(viewport.width * 0.62, viewport.height * 0.55);
void zoom;
await cdp.send("Page.startScreencast", {
  format: "jpeg",
  quality: 95,
  maxWidth: viewport.width * scale,
  maxHeight: viewport.height * scale,
  everyNthFrame: 1,
});
await sleep(300);

const explore = page.getByRole("button", { name: "Explore the isolated demo" });
const hideSidebar = async () => {
  const toggle = page.getByRole("button", { name: "Hide sidebar" });
  if (await toggle.isVisible().catch(() => false)) await toggle.click();
};
const hideHeader = async () => {
  const toggle = page.getByRole("button", { name: "Hide header" });
  if (await toggle.isVisible().catch(() => false)) await toggle.click();
};
// The People step at the top of the frame, so lines turning into cards stay in view.
const peopleOnTop = () =>
  page
    .getByRole("heading", { name: "People", exact: true, level: 1 })
    .evaluate((heading) => heading.scrollIntoView({ block: "start" }));

if (teaser) {
  await card(`${mark}<h1 class="pop">Meetings end.<br>Work doesn't start.</h1>`, 1900);
  await busy(async () => {
    await explore.click();
    await page.getByRole("region", { name: "Synthetic demo session" }).waitFor();
    await hideSidebar();
    await hideHeader();
    await page.getByRole("button", { name: "Open Release readiness", exact: true }).click();
    await page.getByText("Transcript indexing ready").waitFor({ timeout: 30000 });
    await peopleOnTop();
    await sleep(400);
  });
  await card("");
  await caption("<b>1 click</b> turns the transcript into outcomes");
  await sleep(500);
  await glide(page.getByRole("button", { name: "Extract outcomes", exact: true }));
  await busy(() => page.getByText(/Job completed/).waitFor({ timeout: 30000 }));
  await page.getByRole("heading", { name: /draft outcomes? found/ }).waitFor();
  await sleep(1600);
  await caption("Each one tied to <b>the line it came from</b>", 1500);
  await busy(async () => {
    await page.getByRole("button", { name: /Continue (to review|with unassigned people)/ }).click();
    await page.locator("article.outcome").waitFor();
  });
  await caption("Review it. <b>Approve it.</b>");
  for (let i = 0; i < 2; i++) {
    const approve = page.locator("article.outcome").getByRole("button", { name: "Approve outcome" });
    await glide(approve, { pause: 80 });
    await busy(() => page.locator("article.outcome .badge").filter({ hasText: "approved" }).waitFor());
    await sleep(650);
    if (i === 0) await busy(() => page.getByRole("button", { name: "Next outcome" }).click());
  }
  await busy(async () => {
    // The header is hidden in the teaser, so go to My day directly (this wait is cut).
    const workspace = page.url().match(/workspaces\/([^/?]+)/)[1];
    await page.goto(`${base}/workspaces/${workspace}/plan`);
    await page.locator(".plan-candidates li").first().waitFor();
  });
  await caption("Then <b>plan your day</b> ✦");
  await sleep(300);
  await glide(page.locator(".plan-candidates li").first().getByRole("button", { name: "Add to this day" }));
  await busy(() => page.locator(".plan-card").first().waitFor());
  await sleep(1100);
  await caption("");
  await card(endCard, 2600);
} else {
  await card(`${mark}<h1 class="pop">Your meeting just ended.</h1><p class="pop">Who's doing what — and by when?</p>`, 2300);
  await card("");
  await caption("<b>M2O</b> turns the conversation into outcomes you can trust", 1700);
  await glide(explore, { pause: 200 });
  await busy(() => page.getByRole("region", { name: "Synthetic demo session" }).waitFor());
  const departments = page.getByRole("group", { name: "Department experiences" });
  await caption("One workspace per team — <b>Engineering, Finance, People Ops</b>");
  await sleep(500);
  await glide(departments.getByRole("button", { name: "Finance Control", exact: true }), { pause: 150 });
  await busy(() => page.locator("html[data-department='finance']").waitFor({ state: "attached" }));
  await sleep(1300);
  await glide(departments.getByRole("button", { name: "Engineering", exact: true }), { pause: 150 });
  await busy(() => page.locator("html[data-department='engineering']").waitFor({ state: "attached" }));
  await sleep(1100);
  await caption("Start from a transcript — or a <b>recording, transcribed offline</b>");
  await sleep(600);
  await glide(page.getByRole("button", { name: "Open Launch stand-up recording", exact: true }), { click: false });
  await sleep(1300);
  await glide(page.getByRole("button", { name: "Open Release readiness", exact: true }), { pause: 200 });
  await busy(async () => {
    await page.getByText("Transcript indexing ready").waitFor({ timeout: 30000 });
    await peopleOnTop();
    await sleep(400);
  });
  await caption("<b>One click</b> pulls out every action, decision, blocker and risk");
  await sleep(700);
  await glide(page.getByRole("button", { name: "Extract outcomes", exact: true }));
  await busy(() => page.getByText(/Job completed/).waitFor({ timeout: 30000 }));
  await page.getByRole("heading", { name: /draft outcomes? found/ }).waitFor();
  await sleep(1500);
  await caption("Each outcome links to <b>the exact line</b> it came from", 2100);
  const alex = page.getByLabel("Directory match for Alex");
  await caption("Confirm who's who — <b>nothing is assigned on a guess</b>");
  await alex.scrollIntoViewIfNeeded();
  await glide(alex, { click: false, pause: 250 });
  const choice = await alex
    .locator("option")
    .evaluateAll((options) => options.find((o) => o.value)?.value);
  await alex.selectOption(choice);
  await sleep(400);
  await glide(page.locator(".mentions li").filter({ has: alex }).getByRole("button", { name: "Confirm person" }));
  await busy(() => page.getByText("Confirmed directory match", { exact: true }).first().waitFor());
  await sleep(900);
  await busy(async () => {
    await page.getByRole("button", { name: /Continue (to review|with unassigned people)/ }).click();
    await page.locator("article.outcome").waitFor();
  });
  await caption("Review each outcome. <b>Approve what's right.</b>");
  const total = await page.locator(".review-layout nav li").count();
  for (let i = 0; i < total; i++) {
    const approve = page.locator("article.outcome").getByRole("button", { name: "Approve outcome" });
    if (!(await approve.isVisible().catch(() => false))) break;
    await glide(approve, { pause: 60 });
    await busy(() => page.locator("article.outcome .badge").filter({ hasText: "approved" }).waitFor());
    await sleep(i === total - 1 ? 1300 : 420);
    if (i === 1) await caption("Every approval lands in <b>the meter</b> ✓");
    const next = page.getByRole("button", { name: "Next outcome" });
    if (i < total - 1 && (await next.isEnabled())) await busy(() => next.click());
  }
  await busy(async () => {
    await page.getByRole("button", { name: "Continue to handoff" }).click();
    await page.locator(".destination-options").waitFor();
  });
  await caption("Hand it off — a file now, or <b>Jira, Slack, GitHub and LinkedIn</b> in your workspace");
  const boxes = page.locator(".share-workflow fieldset input[type=checkbox]:not(:disabled)");
  const pick = Math.min(3, await boxes.count());
  for (let i = 0; i < pick; i++) {
    await glide(boxes.nth(i), { pause: 40 });
    await sleep(180);
  }
  await page.locator(".destination-options").scrollIntoViewIfNeeded();
  await sleep(1500);
  await glide(page.getByRole("button", { name: "Continue to preparation" }));
  await busy(() => page.getByRole("button", { name: "Prepare handoff" }).waitFor());
  await glide(page.getByRole("button", { name: "Prepare handoff" }));
  await busy(() => page.waitForURL(/handoff=preview/));
  await caption("See <b>exactly what leaves</b> before anything is sent");
  await page.locator(".payload-text").first().scrollIntoViewIfNeeded();
  await sleep(1900);
  const download = page.waitForEvent("download");
  await glide(page.getByRole("button", { name: "Download handoff" }));
  await busy(() => download);
  await busy(() => page.getByRole("button", { name: "Continue to My day" }).waitFor());
  await sleep(500);
  await glide(page.getByRole("button", { name: "Continue to My day" }));
  await busy(() => page.locator(".plan-candidates li").first().waitFor());
  await caption("Then plan <b>your own day</b> — without touching anyone's ticket");
  await sleep(700);
  await glide(page.locator(".plan-candidates li").first().getByRole("button", { name: "Add to this day" }));
  await busy(() => page.locator(".plan-card").first().waitFor());
  await sleep(900);
  const progress = page.locator(".plan-card").first().getByLabel(/^Progress for /);
  await glide(progress, { click: false, pause: 200 });
  await progress.selectOption("done");
  await busy(() => page.getByText("Room to breathe.").waitFor());
  await caption("<b>Done is done.</b> ✦", 1600);
  await caption("");
  await card(endCard, 3400);
}

await cdp.send("Page.stopScreencast");
await sleep(200);
writeFileSync(join(outDir, "timeline.json"), JSON.stringify({ mode, viewport, scale, frames, beats, cuts }, null, 1));
console.log(`${mode}: ${frames.length} frames, ${beats.length} beats, ${cuts.length} cuts`);
await browser.close();
