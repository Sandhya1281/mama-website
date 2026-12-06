import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const checklistPath = join(root, "documentation", "implementation-checklist.md");
const screenshotsDir = join(root, "tests", "screenshots");
const reportsDir = join(root, "tests", "reports");
const serverPort = Number(process.env.PLAYWRIGHT_PORT || 4179);
const baseURL = (process.env.PLAYWRIGHT_BASE_URL || `http://127.0.0.1:${serverPort}`).replace(/\/$/, "");
const viewports = [
  { name: "desktop-1440x900", width: 1440, height: 900 },
  { name: "mobile-390x844", width: 390, height: 844 },
];

function inventoryFromMarkdown(markdown) {
  const routes = [];
  for (const match of markdown.matchAll(/^\|\s*`([^`]+)`\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*$/gm)) {
    routes.push({ route: match[1], page: match[2].trim(), status: match[3].trim() });
  }
  return routes;
}

async function waitForServer(url, child) {
  const started = Date.now();
  let lastError;
  while (Date.now() - started < 20000) {
    if (child?.exitCode !== null && child?.exitCode !== undefined) {
      throw new Error(`Vite exited before becoming ready (code ${child.exitCode}).`);
    }
    try {
      const response = await fetch(`${url}/services`, { signal: AbortSignal.timeout(1500) });
      if (response.ok) return;
      lastError = new Error(`Vite returned HTTP ${response.status}.`);
    } catch (error) {
      lastError = error;
    }
    await new Promise((resolveWait) => setTimeout(resolveWait, 300));
  }
  throw new Error(`Could not connect to ${url}: ${lastError?.message || "timeout"}`);
}

async function ensureServer() {
  try {
    const response = await fetch(`${baseURL}/services`, { signal: AbortSignal.timeout(700) });
    if (response.ok) return { child: null, managed: false };
  } catch {
    // Start a dedicated Vite server below.
  }

  const cli = join(root, "node_modules", "vite", "bin", "vite.js");
  const child = spawn(process.execPath, [cli, "--host", "127.0.0.1", "--port", String(serverPort), "--strictPort"], {
    cwd: root,
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true,
  });
  let serverOutput = "";
  child.stdout.on("data", (chunk) => { serverOutput += chunk.toString(); });
  child.stderr.on("data", (chunk) => { serverOutput += chunk.toString(); });
  try {
    await waitForServer(baseURL, child);
  } catch (error) {
    child.kill();
    throw new Error(`${error.message}\n${serverOutput}`);
  }
  return { child, managed: true };
}

function recordResult(report, name, status, details = {}) {
  report.results.push({ name, status, ...details });
}

async function runCheck(report, name, action) {
  try {
    recordResult(report, name, "passed", await action());
  } catch (error) {
    recordResult(report, name, "failed", { error: error?.stack || String(error) });
  }
}

async function prepareImages(page) {
  return page.evaluate(async () => {
    const images = [...document.images];
    for (const image of images) image.loading = "eager";
    await Promise.all(images.map((image) => image.decode().catch(() => undefined)));
    return images.map((image) => ({
      src: image.currentSrc || image.src,
      alt: image.alt,
      loaded: image.complete && image.naturalWidth > 0,
    }));
  });
}

async function visitAndInspect(browser, route, viewport, report) {
  const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
  const page = await context.newPage();
  const pageErrors = [];
  const consoleErrors = [];
  const failedLocalRequests = [];
  const badLocalResponses = [];
  const localOrigin = new URL(baseURL).origin;

  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push({ text: message.text(), location: message.location() });
  });
  page.on("requestfailed", (request) => {
    try {
      if (new URL(request.url()).origin === localOrigin) {
        failedLocalRequests.push({ url: request.url(), error: request.failure()?.errorText || "request failed" });
      }
    } catch { /* Ignore non-URL request values. */ }
  });
  page.on("response", (response) => {
    try {
      if (new URL(response.url()).origin === localOrigin && response.status() >= 400) {
        badLocalResponses.push({ url: response.url(), status: response.status() });
      }
    } catch { /* Ignore non-URL response values. */ }
  });

  const targetURL = `${baseURL}${route}`;
  const response = await page.goto(targetURL, { waitUntil: "domcontentloaded", timeout: 20000 });
  await page.locator("main h1").first().waitFor({ state: "visible", timeout: 10000 });
  await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => undefined);
  const images = await prepareImages(page);
  const screenshotPath = join(screenshotsDir, `${route.slice(1).replaceAll("/", "-")}-${viewport.name}.png`);
  await page.screenshot({ path: screenshotPath, fullPage: true, animations: "disabled", timeout: 30000 });

  const pageInfo = await page.evaluate(() => ({
    path: location.pathname,
    title: document.title,
    h1: document.querySelector("main h1")?.innerText.trim() || "",
    viewportWidth: innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    internalLinks: [...document.querySelectorAll("a[href]")]
      .map((link) => ({ text: (link.innerText || link.getAttribute("aria-label") || "").trim(), href: link.href })),
    ctas: [...document.querySelectorAll("main a.button")]
      .map((link) => ({ text: link.innerText.trim(), href: link.href })),
    scrollCue: Boolean(document.querySelector(".scroll-cue[href^='#']")),
    homeStructure: location.pathname === "/" ? {
      heroHeight: Math.round(document.querySelector(".home-hero")?.getBoundingClientRect().height || 0),
      timelineSteps: document.querySelectorAll(".timeline-list .timeline-step").length,
      marketRows: document.querySelectorAll(".markets-list article").length,
    } : null,
  }));

  const issues = [];
  if (!response || response.status() >= 400) issues.push(`Navigation returned HTTP ${response?.status() ?? "no response"}.`);
    if (pageInfo.path !== route) issues.push(`Expected route ${route}, rendered ${pageInfo.path}.`);
  if (!pageInfo.title || pageInfo.title === "Maheetan Properties") issues.push("Route title is missing or fell back to the base title.");
  if (!pageInfo.h1 || pageInfo.h1.includes("outside the current implementation scope")) issues.push("Expected page heading is missing; this route rendered the out-of-batch fallback.");
  if (pageInfo.documentWidth > viewport.width) issues.push(`Horizontal overflow: document width ${pageInfo.documentWidth}px exceeds viewport ${viewport.width}px.`);
  if (route === "/" && pageInfo.homeStructure) {
    if (pageInfo.homeStructure.heroHeight < viewport.height - 2) issues.push(`Home hero is shorter than the viewport: ${pageInfo.homeStructure.heroHeight}px.`);
    if (pageInfo.homeStructure.timelineSteps !== 5) issues.push(`Home methodology should show five vertical timeline steps; found ${pageInfo.homeStructure.timelineSteps}.`);
    if (pageInfo.homeStructure.marketRows !== 7) issues.push(`Home micro-market list should show seven rows; found ${pageInfo.homeStructure.marketRows}.`);
  }
  for (const image of images.filter((item) => !item.loaded)) issues.push(`Broken image: ${image.alt || image.src} (${image.src}).`);
  for (const request of failedLocalRequests) issues.push(`Failed local request: ${request.url} (${request.error}).`);
  for (const responseIssue of badLocalResponses) issues.push(`Local asset/page returned HTTP ${responseIssue.status}: ${responseIssue.url}.`);
  for (const error of pageErrors) issues.push(`JavaScript page error: ${error}`);
  for (const cta of pageInfo.ctas) {
    if (!cta.href || cta.href === "#") issues.push(`CTA has no destination: ${cta.text || "(unnamed)"}.`);
  }

  const knownPendingTargets = [...new Set(pageInfo.internalLinks.flatMap((link) => {
    const target = new URL(link.href);
    return target.origin === localOrigin && report.notStartedRoutes.includes(target.pathname) ? [target.pathname] : [];
  }))];
  const undocumentedTargets = [...new Set(pageInfo.internalLinks.flatMap((link) => {
    const target = new URL(link.href);
    if (target.origin !== localOrigin || target.hash || target.pathname === route) return [];
    return report.allDocumentedRoutes.includes(target.pathname) ? [] : [target.pathname];
  }))];
  for (const path of undocumentedTargets) issues.push(`Internal link points outside the documented route inventory: ${path}.`);

  const checkName = `${route} @ ${viewport.width}x${viewport.height}`;
  const checkDetails = {
    screenshot: screenshotPath.replace(`${root}\\`, "").replaceAll("\\", "/"),
    httpStatus: response?.status() ?? null,
    title: pageInfo.title,
    h1: pageInfo.h1,
    documentWidth: pageInfo.documentWidth,
    imagesChecked: images.length,
    pendingTargets: knownPendingTargets,
    consoleWarnings: consoleErrors,
    javascriptErrors: pageErrors,
    issues,
  };

  await context.close();
  return { pageInfo, screenshotPath, issues, checkDetails };
}

async function main() {
  await mkdir(screenshotsDir, { recursive: true });
  await mkdir(reportsDir, { recursive: true });
  const markdown = await readFile(checklistPath, "utf8");
  const inventory = inventoryFromMarkdown(markdown);
  const requestedRoutes = process.env.PLAYWRIGHT_ROUTES?.split(",").map((route) => route.trim()).filter(Boolean);
  const completed = requestedRoutes
    ? inventory.filter((entry) => requestedRoutes.includes(entry.route))
    : inventory.filter((entry) => entry.status.toLowerCase() === "complete");
  const notStarted = inventory.filter((entry) => entry.status.toLowerCase() !== "complete");
  assert.ok(completed.length > 0, "No routes marked Complete were found in the implementation checklist.");

  const report = {
    startedAt: new Date().toISOString(),
    baseURL,
    inventorySource: "documentation/implementation-checklist.md",
    completedRoutes: completed,
    notStartedRoutes: notStarted.map((entry) => entry.route),
    allDocumentedRoutes: inventory.map((entry) => entry.route),
    viewports,
    results: [],
    skipped: [],
    knownGaps: [],
  };

  let server;
  let browser;
  try {
    server = await ensureServer();
    const channel = process.env.PLAYWRIGHT_CHANNEL || "chrome";
    browser = await chromium.launch({ headless: true, channel });

    for (const route of completed) {
      for (const viewport of viewports) {
        await runCheck(report, `route inspection ${route.route} ${viewport.name}`, async () => {
          const result = await visitAndInspect(browser, route.route, viewport, report);
          assert.deepEqual(result.issues, [], result.issues.join("\n"));
          return result.checkDetails;
        });
      }
    }

    await runCheck(report, "desktop Services dropdown and route links", async () => {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      await page.goto(`${baseURL}/services`, { waitUntil: "domcontentloaded" });
      const servicesMenu = page.locator(".nav-menu").first();
      const toggle = servicesMenu.locator(".nav-menu-toggle");
      await toggle.click();
      assert.equal(await toggle.getAttribute("aria-expanded"), "true", "Services dropdown toggle should announce expanded state.");
      assert.equal(await servicesMenu.locator(".nav-dropdown").isVisible(), true, "Services dropdown should be visible after click.");
      const aboutMenu = page.locator(".nav-menu").nth(1);
      const aboutToggle = aboutMenu.locator(".nav-menu-toggle");
      await aboutToggle.click();
      assert.equal(await aboutToggle.getAttribute("aria-expanded"), "true", "About Us dropdown should announce expanded state.");
      assert.equal(await aboutMenu.locator(".nav-dropdown").isVisible(), true, "About Us dropdown should be visible after click.");
      assert.equal(await aboutMenu.locator(".nav-dropdown a[href='/about/how-we-work']").count(), 1, "About Us dropdown should expose its documented route.");
      await servicesMenu.locator(".nav-dropdown a[href='/services/land-aggregators']").click();
      await page.waitForURL(`**/services/land-aggregators`);
      assert.equal(new URL(page.url()).pathname, "/services/land-aggregators");
      await page.locator(".nav-menu").first().locator(".nav-menu-toggle").click();
      await page.locator(".nav-dropdown a[href='/services/builders']").click();
      await page.waitForURL("**/services/builders");
      assert.equal(new URL(page.url()).pathname, "/services/builders");
      await page.locator(".nav-menu > a[href='/services']").click();
      await page.waitForURL("**/services");
      assert.equal(new URL(page.url()).pathname, "/services");
      await page.close();
      return { navigated: ["/services", "/services/land-aggregators", "/services/builders"] };
    });

    await runCheck(report, "mobile menu, Escape close, and internal route navigation", async () => {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      await page.goto(`${baseURL}/`, { waitUntil: "domcontentloaded" });
      const toggle = page.locator(".mobile-toggle");
      await toggle.click();
      assert.equal(await toggle.getAttribute("aria-expanded"), "true");
      const mobileNav = page.locator(".mobile-nav");
      assert.equal(await mobileNav.isVisible(), true);
      const navBounds = await mobileNav.boundingBox();
      assert.ok(navBounds && navBounds.height >= 700, "Home mobile navigation should cover the viewport below the header.");
      await mobileNav.locator("a[href='/services/builders']").click();
      await page.waitForURL("**/services/builders");
      assert.equal(new URL(page.url()).pathname, "/services/builders");
      await page.locator(".mobile-toggle").click();
      assert.equal(await page.locator(".mobile-nav").isVisible(), true);
      await page.keyboard.press("Escape");
      assert.equal(await page.locator(".mobile-nav").isHidden(), true);
      await page.close();
      return { opened: true, routeNavigation: "/services/builders", escapeClosed: true };
    });

    await runCheck(report, "page buttons and scroll controls", async () => {
      const outcomes = [];
      for (const route of completed) {
        const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
        await page.goto(`${baseURL}${route.route}`, { waitUntil: "domcontentloaded" });
        const cue = page.locator(".route-main > .page-hero .scroll-cue, .home-hero .scroll-cue").first();
        assert.equal(await cue.count(), 1, `${route.route} should include its scroll cue.`);
        await cue.click();
        assert.equal(new URL(page.url()).hash, "#page-content", `${route.route} scroll cue should target page content.`);
        const ctas = await page.locator("main a.button, main button.button").evaluateAll((links) => links.map((link) => ({
          label: link.innerText.trim(),
          href: link.getAttribute("href"),
          type: link.tagName === "BUTTON" ? "button" : "link",
        })));
        assert.ok(ctas.length > 0, `${route.route} should include its page CTA.`);
        for (const cta of ctas) {
          if (cta.type === "link") assert.ok(cta.href && !cta.href.startsWith("javascript:"), `${route.route} CTA has an invalid destination.`);
        }
        outcomes.push({ route: route.route, ctas });
        await page.close();
      }
      return { routes: outcomes };
    });

    const contact = inventory.find((entry) => entry.route === "/contact");
    if (contact?.status.toLowerCase() === "complete" || (requestedRoutes && requestedRoutes.includes("/contact"))) {
      await runCheck(report, "contact form required-field validation", async () => {
        const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
        await page.goto(`${baseURL}/contact`, { waitUntil: "domcontentloaded" });
        const form = page.locator("form");
        assert.equal(await form.count(), 1, "Contact route should render one form.");
        const initiallyValid = await form.evaluate((element) => element.checkValidity());
        assert.equal(initiallyValid, false, "Empty contact form should fail native required-field validation.");
        await page.close();
        return { emptyFormRejected: true, submitted: false };
      });
    } else {
      report.skipped.push({
        name: "contact form validation",
        route: "/contact",
        reason: "The implementation checklist marks this route Not started; no implemented contact form is available to validate.",
      });
      report.knownGaps.push("Contact navigation and inquiry validation target /contact, which is not yet implemented.");
    }

    report.knownGaps.push(...[...new Set(report.results.flatMap((result) => result.pendingTargets || []))]
      .map((route) => `Internal navigation points to documented route ${route}, currently marked Not started.`));
  } catch (error) {
    report.fatalError = error?.stack || String(error);
  } finally {
    if (browser) await browser.close().catch(() => undefined);
    if (server?.managed && server.child) server.child.kill();
  }

  report.finishedAt = new Date().toISOString();
  report.knownGaps = [...new Set(report.knownGaps)];
  report.summary = {
    passed: report.results.filter((result) => result.status === "passed").length,
    failed: report.results.filter((result) => result.status === "failed").length,
    skipped: report.skipped.length,
    screenshots: report.results.filter((result) => result.screenshot).length,
  };

  const jsonPath = join(reportsDir, "playwright-results.json");
  const markdownPath = join(reportsDir, "playwright-summary.md");
  await writeFile(jsonPath, `${JSON.stringify(report, null, 2)}\n`);
  const failed = report.results.filter((result) => result.status === "failed");
  const lines = [
    "# Playwright route check",
    "",
    `- Started: ${report.startedAt}`,
    `- Base URL: ${report.baseURL}`,
    `- Completed routes: ${completed.map((entry) => entry.route).join(", ")}`,
    `- Results: ${report.summary.passed} passed, ${report.summary.failed} failed, ${report.summary.skipped} skipped`,
    `- Screenshots: ${report.summary.screenshots}`,
    "",
    "## Failures",
    "",
    ...(failed.length ? failed.flatMap((result) => [`- **${result.name}**`, `  - ${result.error || result.issues?.join("; ") || "See JSON report."}`]) : ["- None." ]),
    "",
    "## Known gaps and skips",
    "",
    ...(report.skipped.length ? report.skipped.map((item) => `- Skipped ${item.name}: ${item.reason}`) : ["- None." ]),
    ...report.knownGaps.map((gap) => `- ${gap}`),
    "",
    `Full results: \`${jsonPath.replace(`${root}\\`, "").replaceAll("\\", "/")}\``,
  ];
  await writeFile(markdownPath, `${lines.join("\n")}\n`);

  console.log(JSON.stringify({
    summary: report.summary,
    screenshotsDir: screenshotsDir.replace(`${root}\\`, "").replaceAll("\\", "/"),
    reports: [jsonPath, markdownPath].map((path) => path.replace(`${root}\\`, "").replaceAll("\\", "/")),
    failures: failed.map((result) => ({ name: result.name, issues: result.issues || result.error })),
    skipped: report.skipped,
    knownGaps: report.knownGaps,
    fatalError: report.fatalError,
  }, null, 2));

  if (report.fatalError || report.summary.failed > 0) process.exitCode = 1;
}

await main();
