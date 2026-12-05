import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const site = "https://tharwainfra.com";
const routes = ["/", "/about", "/about/how-we-work", "/contact"];
const viewports = [
  { name: "desktop-1440x900", width: 1440, height: 900 },
  { name: "mobile-390x844", width: 390, height: 844 },
];
const outputDir = join(root, "documentation", "reference-screenshots");
await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ headless: true, channel: process.env.PLAYWRIGHT_CHANNEL || "chrome" });
const pages = [];
try {
  for (const route of routes) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const response = await page.goto(`${site}${route}`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.locator("h1").first().waitFor({ state: "visible", timeout: 15000 });
    await page.waitForTimeout(1000);
    const details = await page.evaluate(() => ({
      url: location.href,
      title: document.title,
      headings: [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((item) => ({ level: Number(item.tagName.slice(1)), text: item.innerText.trim() })),
      sections: [...document.querySelectorAll("main section")].map((section, index) => ({
        order: index + 1,
        id: section.id,
        className: typeof section.className === "string" ? section.className : "",
        heading: section.querySelector("h1,h2,h3,h4")?.innerText.trim() || "",
        text: section.innerText.trim(),
      })),
      links: [...document.querySelectorAll("a[href]")].map((anchor) => ({
        text: (anchor.innerText || anchor.getAttribute("aria-label") || "").trim(),
        href: anchor.href,
      })),
      images: [...document.images].map((image) => ({ alt: image.alt, src: image.currentSrc || image.src })),
      forms: [...document.forms].map((form) => ({
        action: form.action,
        method: form.method,
        fields: [...form.elements].map((field) => ({
          tag: field.tagName,
          type: field.type || "",
          name: field.name || "",
          id: field.id || "",
          placeholder: field.placeholder || "",
          required: Boolean(field.required),
          label: field.labels?.[0]?.innerText.trim() || "",
        })),
      })),
      controls: [...document.querySelectorAll("button,[role=button],input,select,textarea,summary")].map((control) => ({
        tag: control.tagName,
        type: control.type || "",
        text: (control.innerText || "").trim(),
        ariaLabel: control.getAttribute("aria-label") || "",
        expanded: control.getAttribute("aria-expanded"),
      })),
      assets: [...document.querySelectorAll("script[src],link[href]")].map((item) => item.src || item.href).filter(Boolean),
      bodyText: document.body.innerText.trim(),
    }));
    pages.push({ route, status: response?.status() ?? null, ...details });
    await page.close();
  }

  for (const viewport of viewports) {
    const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
    for (const route of routes) {
      await page.goto(`${site}${route}`, { waitUntil: "domcontentloaded", timeout: 30000 });
      await page.locator("h1").first().waitFor({ state: "visible", timeout: 15000 });
      await page.waitForTimeout(1000);
      const basename = route === "/" ? "home" : route.slice(1).replaceAll("/", "-");
      await page.screenshot({ path: join(outputDir, `${basename}-${viewport.name}.png`), fullPage: true, animations: "disabled", timeout: 30000 });
    }
    await page.close();
  }
} finally {
  await browser.close();
}

await writeFile(join(root, "documentation", "reference-route-audit.json"), `${JSON.stringify({ site, capturedAt: new Date().toISOString(), routes: pages }, null, 2)}\n`);
console.log(JSON.stringify(pages.map((page) => ({ route: page.route, status: page.status, title: page.title, headings: page.headings.map((item) => item.text), forms: page.forms.length, images: page.images.length })), null, 2));
