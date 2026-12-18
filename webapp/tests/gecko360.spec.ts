import { expect, test, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const routes = [
  { path: "/gecko360", heading: /your lecture\. your pace\./i },
  { path: "/gecko360/privacy", heading: "Privacy Policy" },
  { path: "/gecko360/terms", heading: "Terms of Service" },
] as const;

const storeExtensionId = "jnnfelinfdhiehgclnppbodhbhoidjpl";
const releaseScreens = ["playback", "focus", "transcripts", "captions", "themes-shortcuts"] as const;

async function expectIsolatedGeckoPage(page: Page) {
  await expect(page.locator("[data-gecko360-root='true']")).toBeVisible();
  await expect(page.locator(".fc-global-canal-progress")).toHaveCount(0);
  await expect(page.locator(".fc-route-curtain")).toHaveCount(0);
  await expect(page.locator(".site-legal-footer")).toHaveCount(0);
  await expect(page.locator("script[src*='_vercel/insights']")).toHaveCount(0);
  await expect(page.locator("script[src*='va.vercel-scripts.com']")).toHaveCount(0);

  const bodyText = await page.locator("body").innerText();
  expect(bodyText).not.toMatch(/QueueMaster/i);
  expect(bodyText).not.toMatch(/Fourth Canal/i);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
}

test("Gecko360 product and legal routes are public, branded, and isolated", async ({ page }) => {
  for (const route of routes) {
    const response = await page.goto(route.path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: route.heading, level: 1 })).toBeVisible();
    await expectIsolatedGeckoPage(page);
  }
});

test("Gecko360 raw HTML never serializes the parent site brand", async ({ request }) => {
  for (const route of routes) {
    const response = await request.get(route.path);
    await expect(response).toBeOK();
    const html = await response.text();
    expect(html).not.toMatch(/QueueMaster|Fourth Canal/i);
    expect(html).not.toContain("fc-global-canal-progress");
    expect(html).not.toContain("fc-route-curtain");
    expect(html).not.toContain("site-legal-footer");
    expect(html).not.toContain("@vercel/analytics");
    expect(html).not.toContain("@vercel/speed-insights");
  }
});

test("Gecko360 has an isolated route error boundary", () => {
  const source = fs.readFileSync(path.join(process.cwd(), "src/app/gecko360/error.tsx"), "utf8");

  expect(source).toContain('data-gecko360-error="true"');
  expect(source).toContain('href="/gecko360"');
  expect(source).not.toMatch(/QueueMaster|Fourth Canal|href="\/support"/i);
});

test("root error fallbacks cannot leak parent branding into Gecko360", () => {
  const fallbacks = ["src/app/error.tsx", "src/app/global-error.tsx"].map((file) =>
    fs.readFileSync(path.join(process.cwd(), file), "utf8"),
  );

  for (const source of fallbacks) {
    expect(source).not.toMatch(/QueueMaster|Fourth Canal|fc-site|site-legal-footer|href=/i);
    expect(source).toMatch(/Temporary problem/);
    expect(source).toMatch(/Try again/);
  }
  expect(fallbacks[0]).toContain('data-root-error="true"');
  expect(fallbacks[1]).toContain('data-global-error="true"');
});

test("Gecko360 has absolute metadata, its own icon, and SoftwareApplication data", async ({ page }) => {
  await page.goto("/gecko360");

  await expect(page).toHaveTitle("Gecko360 — Better controls for Echo360 lessons");
  await expect(page.locator("link[rel='canonical']")).toHaveAttribute(
    "href",
    "https://fourthcanal.com/gecko360",
  );
  await expect(page.locator("meta[property='og:url']")).toHaveAttribute(
    "content",
    "https://fourthcanal.com/gecko360",
  );
  await expect(page.locator("meta[property='og:site_name']")).toHaveAttribute("content", "Gecko360");
  await expect(page.locator("meta[property='og:image']").first()).toHaveAttribute(
    "content",
    "https://fourthcanal.com/gecko360/release-2.0.2/playback.webp",
  );
  await expect(page.locator("link[rel~='icon'][href='https://fourthcanal.com/gecko360/gecko360-icon-512.png']")).toHaveCount(1);

  const structuredData = await page.locator("script[type='application/ld+json']").evaluateAll((nodes) =>
    nodes.map((node) => JSON.parse(node.textContent || "null")),
  );
  expect(structuredData).toHaveLength(1);
  expect(structuredData[0]).toMatchObject({
    "@type": "SoftwareApplication",
    name: "Gecko360",
    softwareVersion: "2.0.2",
    author: { "@type": "Person", name: "Rick Ahn" },
  });
  expect(structuredData[0].installUrl).toContain(storeExtensionId);
  expect(structuredData[0].offers).toEqual(expect.arrayContaining([
    expect.objectContaining({ price: "0", availability: "https://schema.org/InStock" }),
    expect.objectContaining({ price: "3.99", availability: "https://schema.org/InStock" }),
  ]));
  expect(JSON.stringify(structuredData)).not.toMatch(/QueueMaster|Fourth Canal/);
  expect(JSON.stringify(structuredData)).not.toContain("PreOrder");

  for (const [path, canonical] of [
    ["/gecko360/privacy", "https://fourthcanal.com/gecko360/privacy"],
    ["/gecko360/terms", "https://fourthcanal.com/gecko360/terms"],
  ] as const) {
    await page.goto(path);
    await expect(page.locator("link[rel='canonical']")).toHaveAttribute("href", canonical);
    await expect(page.locator("meta[property='og:url']")).toHaveAttribute("content", canonical);
  }
});

test("installation and purchase actions lead to the released product and current pricing", async ({ page }) => {
  await page.goto("/gecko360");

  const installLinks = page.getByRole("link", { name: /add to chrome/i });
  expect(await installLinks.count()).toBeGreaterThan(0);
  for (const link of await installLinks.all()) {
    const destination = new URL((await link.getAttribute("href"))!);
    expect(destination.origin).toBe("https://chromewebstore.google.com");
    expect(destination.pathname).toContain(storeExtensionId);
  }

  const premiumLink = page.locator("main").getByRole("link", { name: "Buy Premium", exact: true }).first();
  await expect(premiumLink).toHaveAttribute("href", "#compare");
  await premiumLink.focus();
  await expect(premiumLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/gecko360#compare$/);

  const comparison = page.locator("#compare");
  await expect(comparison).toContainText("$3.99");
  await expect(comparison).toContainText(/USD/);
  await expect(comparison).toContainText(/year/i);
  await expect(comparison).toContainText(/seven.day/i);
  await expect(comparison).toContainText(/email/i);
  await expect(comparison).toContainText(/no card|no credit card|without.*card/i);
  await expect(comparison).toContainText(/renew.*unless cancel/i);

  const freePlan = comparison.locator("article").filter({ hasText: /Gecko360 Free/ });
  await expect(freePlan).toContainText(/Focus View/);
  await expect(freePlan).toContainText(/TXT.*VTT/);
  await expect(freePlan).toContainText(/Default/);

  const upgrade = page.locator("#upgrade");
  await expect(upgrade).toContainText(/Open Gecko360/);
  await expect(upgrade).toContainText("Choose Plans & Help");
  await expect(upgrade).toContainText(/Buy Premium/);
  await expect(page.locator("a[href*='extensionpay.com'][href*='api_key']")).toHaveCount(0);
  await expect(page.locator("[data-gecko-control-demo]")).toHaveCount(0);
  await expect(page.locator("main")).not.toContainText(/coming soon|launch pending|release candidate|fixed control bar/i);
});

test("current screenshots load with descriptions and deferred lower-page images", async ({ page }) => {
  await page.goto("/gecko360");

  for (const name of releaseScreens) {
    const screenshot = page.locator(`main img[src*='${name}.webp']`).first();
    await expect(screenshot).toHaveAttribute("width", "1280");
    await expect(screenshot).toHaveAttribute("height", "800");
    expect((await screenshot.getAttribute("alt"))?.length).toBeGreaterThan(15);
    await screenshot.scrollIntoViewIfNeeded();
    await expect(screenshot).toBeVisible();
    await expect.poll(() => screenshot.evaluate((node) => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }

  expect(await page.locator("main img[loading='lazy']").count()).toBeGreaterThanOrEqual(4);
  await expect(page.locator("main img[src*='playback.webp']").first()).not.toHaveAttribute("loading", "lazy");
});

test("frequently asked questions remain independent and keyboard accessible", async ({ page }) => {
  await page.goto("/gecko360#faq");
  const questions = page.locator("#faq details");
  expect(await questions.count()).toBeGreaterThanOrEqual(3);

  for (const question of await questions.all()) {
    const summary = question.locator("summary");
    await summary.focus();
    await expect(summary).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(question).toHaveAttribute("open", "");
    await expect(question.locator("p").first()).toBeVisible();
  }

  await expect(questions.first()).toHaveAttribute("open", "");
  await questions.first().locator("summary").press("Enter");
  await expect(questions.first()).not.toHaveAttribute("open", "");
  await expect(questions.nth(1)).toHaveAttribute("open", "");
});

test("product information, purchase guidance, and FAQs work without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 1440, height: 1000 } });
  try {
    await page.goto(new URL("/gecko360", baseURL).toString());
    await expect(page.getByRole("heading", { name: routes[0].heading, level: 1 })).toBeVisible();
    await page.locator("main").getByRole("link", { name: "Buy Premium", exact: true }).first().click();
    await expect(page).toHaveURL(/#compare$/);
    await expect(page.locator("#compare")).toContainText("$3.99");
    await expect(page.locator("#upgrade")).toContainText(/Choose Plans/);
    const firstQuestion = page.locator("#faq details").first();
    await firstQuestion.locator("summary").click();
    await expect(firstQuestion).toHaveAttribute("open", "");
    await expect(firstQuestion.locator("p").first()).toBeVisible();
  } finally {
    await page.close();
  }
});

test("refund, seller, cancellation, privacy, and non-affiliation claims remain explicit", async ({ page }) => {
  await page.goto("/gecko360/terms");
  await expect(page.getByText(/Rick Ahn is the independent developer and seller/i)).toBeVisible();
  await expect(page.getByText(/If it displays a different seller name, checkout must not proceed/i)).toBeVisible();
  await expect(page.getByText(/Gecko360 Premium is offered only at \$3\.99 USD per year/i)).toBeVisible();
  await expect(page.getByText(/subscription renews automatically each year.*unless canceled/i)).toBeVisible();
  await expect(page.getByText(/different price, currency, or billing interval, checkout must not proceed/i)).toBeVisible();
  await expect(page.getByText(/Cancellation stops future renewal and does not automatically refund a prior charge/i)).toBeVisible();
  await expect(page.getByText(/cancel without a refund, Premium access normally continues through the paid term/i)).toBeVisible();
  await expect(page.getByText(/first paid charge for Gecko360 Premium is refundable.*seven calendar days/i)).toBeVisible();
  await expect(page.getByText(/Renewal charges are non-refundable except where legally required/i)).toBeVisible();
  await expect(page.getByText(/approved eligible refund includes immediate subscription cancellation/i)).toBeVisible();
  await expect(page.getByText(/Premium access ends when the payment provider records the cancellation.*Free features remain available/i)).toBeVisible();
  await expect(page.getByText(/Gecko360 Free includes speed controls, 10-second and one-minute seek/i)).toBeVisible();
  await expect(page.getByText(/does not discover, reconstruct, unlock, or download lecture video or audio/i)).toBeVisible();
  await expect(page.getByText(/remains off on Echo360 until you review its in-product disclosure/i)).toBeVisible();
  await expect(page.getByText(/not affiliated with, endorsed by, sponsored by, or an official product of Echo360/i).first()).toBeVisible();

  await page.goto("/gecko360/privacy");
  await expect(page.getByText(/This release does not restyle or modify Echo360 Courses/i)).toBeVisible();
  await expect(page.getByText(/remains off on Echo360 until you review its in-product disclosure/i)).toBeVisible();
  await expect(page.getByText(/AES-GCM encrypted records/i)).toBeVisible();
  await expect(page.getByText(/non-exportable browser key/i)).toBeVisible();
  await expect(page.getByText(/removed from Chrome Sync and local extension storage/i)).toBeVisible();
  await expect(page.getByText(/Account services remain off until you explicitly choose/i)).toBeVisible();
  await expect(page.getByText(/After account services have been activated by an account action/i)).toBeVisible();
  await expect(
    page.locator("p").filter({ hasText: /Those requests do not include Echo360 activity, lesson titles, captions, transcripts/i }),
  ).toBeVisible();
  await expect(page.getByText(/ExtensionPay receives ordinary network request information.*IP address/i)).toBeVisible();
  await expect(page.getByText(/requested VTT export.*suggested filename.*MIME type.*referrer/i)).toBeVisible();
  await expect(page.getByText(/does not store that metadata and leaves unrelated downloads unchanged/i)).toBeVisible();
  await expect(page.getByText(/checkout, payment, or subscription-management services/i)).toBeVisible();
  await expect(page.getByText(/Stripe may process an IP address.*approximate location derived from the IP address/i)).toBeVisible();
  await expect(page.getByText(/does not request GPS or precise device location/i)).toBeVisible();
  await expect(
    page.getByText(/Billing and account records may be reviewed only when needed to administer the payment relationship/i),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "ExtensionPay's privacy information" })).toHaveAttribute(
    "href",
    "https://extensionpay.com/",
  );
  await expect(page.getByRole("link", { name: "Stripe's privacy policy" })).toHaveAttribute(
    "href",
    "https://stripe.com/privacy",
  );
});

for (const viewport of [{ width: 1440, height: 1000 }, { width: 1920, height: 1080 }]) {
  test(`Gecko360 remains readable and contained at ${viewport.width} × ${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);

    for (const route of routes) {
      await page.goto(route.path);
      await expect(page.getByRole("heading", { name: route.heading, level: 1 })).toBeVisible();
      await expect(page.getByRole("link", { name: "Gecko360 home" })).toBeVisible();
      await expectIsolatedGeckoPage(page);
      await expect(page.locator("body")).toHaveCSS("background-color", "rgb(255, 255, 255)");
      await expect(page.locator("body")).toHaveCSS("padding-right", "0px");
      const root = page.locator("[data-gecko360-root='true']");
      await expect(root).toHaveCSS("background-color", "rgb(255, 255, 255)");
      const bounds = await root.evaluate((node) => ({
        left: node.getBoundingClientRect().left,
        right: node.getBoundingClientRect().right,
        viewportWidth: document.documentElement.clientWidth,
      }));
      expect(bounds.left).toBeCloseTo(0, 1);
      expect(bounds.right).toBeCloseTo(bounds.viewportWidth, 1);
    }
  });
}

test("reduced motion keeps product and legal navigation free of animations", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/gecko360");

  for (const destination of ["Privacy", "Gecko360 home"] as const) {
    const root = page.locator("[data-gecko360-root='true']");
    await expect(root).toHaveCSS("animation-name", "none");
    expect(await root.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0);
    await expect(page.locator(".fc-route-curtain")).toHaveCount(0);
    await page.getByRole("link", { name: destination, exact: true }).click();
    await expect(page).toHaveURL(destination === "Privacy" ? /\/gecko360\/privacy$/ : /\/gecko360$/);
  }

  await expect(page.getByRole("heading", { name: routes[0].heading, level: 1 })).toBeVisible();
  await expect(page.locator(".fc-route-curtain")).toHaveCount(0);
});

test("robots and sitemap publish all three Gecko360 routes", async ({ request }) => {
  const [robotsResponse, sitemapResponse] = await Promise.all([
    request.get("/robots.txt"),
    request.get("/sitemap.xml"),
  ]);
  await expect(robotsResponse).toBeOK();
  await expect(sitemapResponse).toBeOK();

  const robots = await robotsResponse.text();
  const sitemap = await sitemapResponse.text();
  for (const path of ["/gecko360", "/gecko360/privacy", "/gecko360/terms"]) {
    expect(robots).toContain(`Allow: ${path}`);
    expect(sitemap).toContain(`https://fourthcanal.com${path}`);
  }
});

test("QueueMaster home does not advertise or link to Gecko360", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("a[href='/gecko360']")).toHaveCount(0);
  await expect(page.getByText("Gecko360", { exact: true })).toHaveCount(0);
});
