import { expect, test, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const routes = [
  { path: "/gecko360", heading: /stick better controls/i },
  { path: "/gecko360/privacy", heading: "Privacy Policy" },
  { path: "/gecko360/terms", heading: "Terms of Service" },
] as const;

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
    "https://fourthcanal.com/gecko360/playback-controls.png",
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
  expect(JSON.stringify(structuredData)).not.toMatch(/QueueMaster|Fourth Canal/);

  for (const [path, canonical] of [
    ["/gecko360/privacy", "https://fourthcanal.com/gecko360/privacy"],
    ["/gecko360/terms", "https://fourthcanal.com/gecko360/terms"],
  ] as const) {
    await page.goto(path);
    await expect(page.locator("link[rel='canonical']")).toHaveAttribute("href", canonical);
    await expect(page.locator("meta[property='og:url']")).toHaveAttribute("content", canonical);
  }
});

test("pricing, refund, seller, cancellation, and non-affiliation claims are explicit", async ({ page }) => {
  await page.goto("/gecko360");
  await expect(page.getByText("$3.99", { exact: false }).first()).toBeVisible();
  await expect(page.getByText(/seven-day no-card trial/i).first()).toBeVisible();
  await expect(page.getByText("TXT and VTT caption downloads", { exact: true }).first()).toBeVisible();
  await expect(page.getByText(/Focus View with source, fullscreen, and caption choices/i)).toBeVisible();
  await expect(page.getByText(/Stable audio and the Default Gekko/i)).toBeVisible();
  await expect(page.getByText(/Off until you enable it/i).first()).toBeVisible();
  await page.getByText("Does Gecko360 download lecture video or audio?").click();
  await expect(page.getByText(/does not discover, reconstruct, unlock, or download lecture video or audio/i).first()).toBeVisible();
  await expect(page.getByText(/Coming soon to the Chrome Web Store/i).first()).toBeVisible();
  await expect(page.getByText(/No Gecko360 website account is required/i)).toBeVisible();
  await expect(page.getByText(/Start the seven-day Premium trial with an email confirmation/i)).toBeVisible();
  await expect(page.getByText(/No lecture data sent to the developer/i)).toBeVisible();

  const controlDemo = page.locator("[data-gecko-control-demo='true']");
  await expect(controlDemo.locator("[data-control-row]")).toHaveCount(2);
  await expect(controlDemo.locator("[data-control]")).toHaveCount(13);
  await expect(controlDemo.locator("[data-control='downloads']")).toContainText(/popup/i);
  await expect(controlDemo.locator("[data-control='focus'], [data-control='txt']")).toHaveCount(0);
  await page.getByText("Will Gecko360 change my Echo360 Courses or Library pages?").click();
  await expect(page.getByText(/This release leaves Courses, Library, and section pages native and untouched/i)).toBeVisible();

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

test("Gecko360 remains readable and contained on a mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const route of routes) {
    await page.goto(route.path);
    await expect(page.getByRole("heading", { name: route.heading, level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: "Gecko360 home" })).toBeVisible();
    await expectIsolatedGeckoPage(page);
  }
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
