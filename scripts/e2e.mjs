// Functional smoke test against a running server: BASE_URL=http://localhost:3100 node scripts/e2e.mjs
import { chromium } from "@playwright/test";
const base = process.env.BASE_URL ?? "http://localhost:3100";
const submitReal = process.env.E2E_SUBMIT === "1";
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1366, height: 820 }, locale: "de-DE" });
const p = await ctx.newPage();
const errors = [];
p.on("pageerror", (e) => errors.push(String(e)));
const results = [];
const check = async (name, fn) => { try { await fn(); results.push(`PASS ${name}`); } catch (e) { results.push(`FAIL ${name}: ${String(e.message).split("\n")[0]}`); } };
const assert = (c, m) => { if (!c) throw new Error(m); };
const text = () => p.locator("main").innerText();

await check("unprefixed URL redirects by Accept-Language (de)", async () => { await p.goto(`${base}/about`); assert(p.url().endsWith("/de/about"), p.url()); });
await check("old /skills URL redirects to /capabilities", async () => { await p.goto(`${base}/en/skills`); assert(p.url().endsWith("/en/capabilities"), p.url()); });
await check("language switch keeps page", async () => { await p.goto(`${base}/en/capabilities`); await p.locator("header").getByRole("link", { name: "ไทย" }).click(); await p.waitForURL("**/th/capabilities"); assert((await p.locator("html").getAttribute("lang")) === "th", "lang"); });
await check("unknown route -> 404", async () => { const r = await p.goto(`${base}/en/nope`); assert(r.status() === 404, `status ${r.status()}`); });
await check("no page numbers or complexity labels anywhere", async () => { for (const s of ["", "/lab", "/command-center"]) { await p.goto(`${base}/en${s}`); const t = await p.locator("body").innerText(); assert(!/complexity|\b0[1-9]\s*\/\s*0?9\b/i.test(t), `found on ${s}`); } });
await check("footer has mailto and tel links", async () => { await p.goto(`${base}/en`); assert(await p.locator('footer a[href="mailto:chaiyaphol.752@gmail.com"]').count() > 0, "mailto"); assert(await p.locator('footer a[href="tel:+4915154914268"]').count() > 0, "tel"); });
await check("home: one h1, the offer, and the sample scope sheet", async () => { await p.goto(`${base}/en`, { waitUntil: "networkidle" }); assert((await p.locator("h1").count()) === 1, "h1 count"); assert(/no website too big/i.test(await p.locator("h1").innerText()), "headline"); assert((await p.locator('main input[type="radio"]').count()) === 4, "project types"); });
await check("home: choosing a project type rewrites the scope sheet and its enquiry link", async () => { await p.goto(`${base}/en`, { waitUntil: "networkidle" }); const sheet = p.locator(".sheet").first(); const before = await sheet.innerText(); await sheet.getByText("Platform", { exact: true }).click(); await p.waitForTimeout(200); const after = await sheet.innerText(); assert(after !== before && /user accounts/i.test(after), "sheet did not change"); assert((await sheet.locator('a[href="/en/contact?type=platform"]').count()) === 1, "enquiry link"); });
await check("home: the 3D stage loads or falls back, and every building has its section", async () => { await p.goto(`${base}/en`, { waitUntil: "networkidle" }); await p.waitForSelector('.stage-view[data-mode="live"], .stage-view[data-mode="still"]', { timeout: 15000 }); for (const id of ["factory", "university", "platform", "corporate"]) { assert((await p.locator(`#service-${id}`).count()) === 1, id); assert((await p.locator(`#service-${id} a[href="/en/contact?type=${id}"]`).count()) === 1, `${id} link`); } });
await check("home: the model stays inside its section", async () => { const over = await p.evaluate(() => { window.scrollTo(0, document.body.scrollHeight); const s = document.querySelector(".stage").getBoundingClientRect(), v = document.querySelector(".stage-view").getBoundingClientRect(); return v.bottom - s.bottom; }); assert(over <= 1, `view hangs out by ${over}px`); });
await check("home: every proof claim links to something checkable", async () => { await p.goto(`${base}/en`, { waitUntil: "networkidle" }); const proof = p.locator('section[aria-labelledby="proof-title"]'); const rows = await proof.locator("li").count(); assert(rows >= 5, `rows ${rows}`); assert((await proof.locator("li a").count()) >= rows, "a row without a link"); for (const href of ["https://wat-charoen-dham.de", "https://github.com/chaiyaphol752/Portfolio-", "https://github.com/chaiyaphol752/python-vibe-learning"]) assert((await proof.locator(`a[href="${href}"]`).count()) === 1, href); assert((await proof.locator('a[href^="https://pagespeed.web.dev/"]').count()) === 1, "pagespeed"); assert((await proof.locator('a[href^="https://securityheaders.com/"]').count()) === 1, "securityheaders"); });
await check("home: selected work, process and marketplaces are present", async () => { for (const id of ["services", "work", "process", "platforms"]) assert((await p.locator(`#${id}`).count()) === 1, id); assert((await p.locator('#work a[href="/en/projects#project-wat-charoen-dham"]').count()) === 1, "project detail link"); const t = await p.locator("#platforms").textContent(); assert(/Upwork/.test(t) && /Fastwork/.test(t), "platform names"); });
await check("home: FAQ answers open and no price is invented", async () => { const first = p.locator('section[aria-labelledby="faq-title"] details').first(); await first.locator("summary").click(); assert(await first.evaluate((d) => d.open), "details closed"); const body = await p.locator("main").textContent(); assert(!/[€$฿]\s?\d|\d\s?(€|EUR|USD|THB)/.test(body), "price found"); });
await check("header links to the home sections from other pages", async () => { await p.goto(`${base}/en/about`); await p.locator('header a[href="/en#process"]').first().click(); await p.waitForURL("**/en#process"); });
await check("palette opens with Ctrl+K and navigates", async () => { await p.goto(`${base}/en`, { waitUntil: "networkidle" }); await p.keyboard.press("Control+k"); await p.getByRole("combobox").fill("lab"); await p.keyboard.press("Enter"); await p.waitForURL("**/en/lab"); });
await check("mobile menu lists client pages, background pages and contact actions", async () => { await p.setViewportSize({ width: 360, height: 780 }); await p.goto(`${base}/en`); await p.getByRole("button", { name: /menu/i }).click(); const d = p.locator("dialog[open]"); assert((await d.locator("ul li a[href^='/en']").count()) >= 12, "pages"); assert((await d.locator('a[href="/en#services"]').count()) === 1, "services anchor"); assert(await d.locator('a[href^="tel:"]').count() === 1, "tel"); await p.keyboard.press("Escape"); await p.setViewportSize({ width: 1366, height: 820 }); });
await check("AI circuit: selecting Python highlights its connections", async () => { await p.goto(`${base}/en/ai-native`); const before = await p.locator("main").innerText(); await p.getByRole("button", { name: /^python$/i }).first().click(); await p.waitForTimeout(300); const after = await text(); assert(after !== before && /automation/i.test(after), "inspector did not change"); });
await check("generated circuit SVG is served", async () => { const r = await p.request.get(`${base}/generated/ai-circuit.svg`); assert(r.ok() && (await r.text()).includes("generate_ai_circuit.py"), "svg"); });
await check("capability network reacts to selection", async () => { await p.goto(`${base}/en/capabilities`); const btn = p.getByRole("button", { name: /chatgpt/i }).first(); await btn.click(); await p.waitForTimeout(200); const pressed = (await btn.getAttribute("aria-pressed")) ?? (await btn.getAttribute("aria-selected")) ?? (await btn.getAttribute("aria-current")); assert(pressed && pressed !== "false", `state ${pressed}`); });
await check("project search filters to an empty state", async () => { await p.goto(`${base}/en/projects`); await p.getByRole("searchbox").or(p.locator("input[type=search]")).first().fill("zzzzqq"); await p.waitForTimeout(400); assert(/no project|0 of|nothing/i.test(await text()), "no empty state"); });
await check("lab JSON inspector flags invalid JSON", async () => { await p.goto(`${base}/en/lab`); await p.getByRole("tab", { name: /json/i }).click(); const ta = p.locator("textarea:visible").first(); await ta.fill('{"a": }'); await p.waitForTimeout(400); assert(/invalid|line 1/i.test(await text()), "no error"); });
await check("lab API inspector calls /api/health", async () => { await p.goto(`${base}/en/lab`); await p.getByRole("tab", { name: /api|request/i }).first().click(); await p.getByRole("button", { name: /send/i }).first().click(); await p.waitForTimeout(1500); assert(/200/.test(await text()), "no 200"); });
await check("terminal runs `capabilities`", async () => { await p.goto(`${base}/en/command-center`); const i = p.locator('input[maxlength="120"]'); await i.fill("capabilities"); await i.press("Enter"); await p.waitForTimeout(300); assert(/python/i.test(await text()), "no output"); });
await check("terminal refuses shell commands", async () => { const i = p.locator('input[maxlength="120"]'); await i.fill("rm -rf /"); await i.press("Enter"); await p.waitForTimeout(300); assert(/unknown|not found|help/i.test(await text()), "no rejection"); });
await check("contact: ?type=redesign preselects enquiry type", async () => { await p.goto(`${base}/en/contact?type=redesign`); await p.waitForTimeout(500); assert((await p.locator('select[name="enquiryType"]').inputValue()) === "redesign", "not preselected"); });
await check("contact: client validation errors", async () => { await p.goto(`${base}/en/contact`); await p.getByRole("button", { name: /send/i }).click(); await p.waitForTimeout(300); assert((await p.locator('[aria-invalid="true"]').count()) >= 3, "no invalid fields"); });
await check("contact: has direct email + phone", async () => { assert(await p.locator('main a[href="mailto:chaiyaphol.752@gmail.com"]').count() > 0, "mailto"); assert(await p.locator('main a[href="tel:+4915154914268"]').count() > 0, "tel"); });
// Real submissions send email once Resend is configured, so they are opt-in: E2E_SUBMIT=1.
if (submitReal) await check("contact: REAL submission is delivered", async () => {
  await p.goto(`${base}/en/contact`);
  await p.locator('input[name="name"]').fill("Portfolio QA");
  await p.locator('input[name="email"]').fill(process.env.E2E_EMAIL ?? "qa@example.com");
  await p.locator('select[name="enquiryType"]').selectOption("other");
  await p.locator('textarea[name="message"]').fill("Automated production check of the contact pipeline. Please ignore.");
  await p.locator('input[name="consent"]').check();
  await p.getByRole("button", { name: /send/i }).click();
  await p.waitForTimeout(6000);
  const t = await text();
  assert(/thank|received|sent|reached/i.test(t) && !/unavailable|can.t deliver|went wrong/i.test(t), t.slice(0, 300));
});
await check("operator showcase renders with its figure and exit links", async () => {
  await p.goto(`${base}/en/operator`, { waitUntil: "networkidle" });
  assert((await p.locator("h1").innerText()).trim() === "Operator", "h1");
  assert((await p.locator('svg[role="img"][aria-label*="masked"]').count()) === 1, "figure alt");
  assert((await p.locator('main a[href="/en/contact"]').count()) >= 1, "exit link");
  await p.mouse.wheel(0, 4000); await p.waitForTimeout(400);
  assert((await p.locator("[data-scene][data-active]").count()) >= 1, "scroll director inactive");
});
await check("operator is hidden from client navigation but reachable by URL", async () => {
  await p.goto(`${base}/en`, { waitUntil: "networkidle" });
  assert((await p.locator('#operator-entry-title').count()) === 0, "home entry still present");
  assert((await p.locator('header nav a[href="/en/operator"]').count()) === 0, "header link still present");
  assert((await p.locator('footer a[href="/en/operator"]').count()) === 0, "footer link still present");
});
await check("operator: screen inspector, safe console, visor", async () => {
  await p.goto(`${base}/en/operator`, { waitUntil: "networkidle" });
  const triggers = p.locator('main button[aria-haspopup="dialog"]');
  assert((await triggers.count()) >= 6, "interactive screens");
  const arch = p.getByRole("button", { name: "Open Architecture" }).first();
  await arch.scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await arch.click({ force: true }); await p.waitForTimeout(600);
  assert(/View full architecture/.test(await p.locator("dialog[open]").innerText()), "architecture inspector");
  await p.keyboard.press("Escape"); await p.waitForTimeout(200);
  const term = p.getByRole("button", { name: "Open Terminal" }).first();
  await term.click({ force: true }); await p.waitForTimeout(600);
  const input = p.locator("dialog[open] input"); await input.fill("security"); await input.press("Enter"); await p.waitForTimeout(200);
  assert(/Content-Security-Policy/.test(await p.locator("dialog[open]").innerText()), "console output");
  await p.keyboard.press("Escape");
  await p.getByRole("button", { name: /visor/i }).click({ force: true }); await p.waitForTimeout(300);
  assert((await p.locator("#operator-root[data-sync]").count()) === 1, "visor easter egg");
});
await check("operator: scene rail and surprise switch toggle the lights", async () => {
  await p.goto(`${base}/en/operator`, { waitUntil: "networkidle" });
  assert((await p.locator("[data-rail]").count()) === 8, "rail");
  await p.getByRole("button", { name: "Do not press" }).click(); await p.waitForTimeout(1300);
  assert((await p.locator("#operator-root[data-lights]").count()) === 1, "lights on");
  assert(/source is public/.test(await p.locator('[role="status"][data-shown]').innerText()), "message");
  await p.getByRole("button", { name: "Lights off" }).click(); await p.waitForTimeout(1300);
  assert((await p.locator("#operator-root[data-lights]").count()) === 0, "lights off");
});
await check("security headers present (CSP, HSTS, frame, nosniff, COOP)", async () => {
  const h = (await p.request.get(`${base}/en`)).headers();
  for (const k of ["content-security-policy", "strict-transport-security", "x-frame-options", "x-content-type-options", "referrer-policy", "permissions-policy", "cross-origin-opener-policy"]) assert(h[k], `missing ${k}`);
  assert(/frame-ancestors 'none'/.test(h["content-security-policy"]) && /object-src 'none'/.test(h["content-security-policy"]), "csp directives");
  assert(!h["x-powered-by"], "x-powered-by exposed");
});
await check("health endpoint is minimal (no versions or secrets)", async () => {
  const body = await (await p.request.get(`${base}/api/health`)).text();
  assert(!/v\d+\.\d+\.\d+|re_[A-Za-z0-9]|postgres:\/\/|DATABASE_URL|RESEND_API_KEY/.test(body), "health leaks detail");
});
await check("/api/health ok", async () => { const r = await p.request.get(`${base}/api/health`); assert(r.ok(), "status"); });
await check("sitemap + robots", async () => { const map = await (await p.request.get(`${base}/sitemap.xml`)).text(); assert(map.includes("/th/contact") && map.includes("/de/privacy"), "sitemap"); assert(!map.includes("/via/") && !map.includes("/operator"), "unlisted page in sitemap"); assert((await (await p.request.get(`${base}/robots.txt`)).text()).includes("Sitemap"), "robots"); });
await check("privacy page exists in every language and is linked from the footer and the form", async () => {
  for (const l of ["en", "de", "th"]) { const r = await p.goto(`${base}/${l}/privacy`); assert(r.status() === 200, `${l} ${r.status()}`); assert((await p.locator("h1").count()) === 1, `${l} h1`); assert(/NEXT_LOCALE/.test(await text()), `${l} cookie`); }
  await p.goto(`${base}/en/contact`);
  assert((await p.locator('footer a[href="/en/privacy"]').count()) === 1, "footer link"); assert((await p.locator('main a[href="/en/privacy"]').count()) === 1, "form link");
});
await check("marketplace editions carry no contact details and stay out of search", async () => {
  for (const path of ["/en/via/upwork", "/de/via/upwork", "/th/via/fastwork", "/en/via/fastwork"]) {
    const r = await p.request.get(`${base}${path}`); assert(r.status() === 200, `${path} ${r.status()}`);
    const html = await r.text();
    assert(!/chaiyaphol\.752|gmail\.com|mailto:|tel:|54914268|"telephone"|"email"/i.test(html), `${path} leaks contact details`);
    assert(!/href="\/(en|de|th)\/(contact|about|privacy|command-center|systems)[^"]*"/.test(html), `${path} links to a page with contact details`);
    assert(/<meta name="robots" content="noindex/.test(html), `${path} is indexable`);
  }
  assert((await p.request.get(`${base}/en/via/freelancer`)).status() === 404, "unknown platform");
});
await check("icons and social image are served", async () => {
  for (const [path, type] of [["/favicon.ico", "image/"], ["/icon.svg", "image/svg"], ["/apple-touch-icon.png", "image/png"], ["/og.png", "image/png"]]) { const r = await p.request.get(`${base}${path}`); assert(r.ok() && (r.headers()["content-type"] ?? "").startsWith(type), `${path} ${r.status()}`); }
  const html = await (await p.request.get(`${base}/en`)).text(); assert(/property="og:image" content="[^"]*\/og\.png"/.test(html), "og:image"); assert(/"@type":"FAQPage"/.test(html), "FAQ structured data");
});
await check("no uncaught page errors", async () => { assert(errors.length === 0, errors.slice(0, 2).join(" | ")); });
console.log(results.join("\n")); await b.close(); process.exitCode = results.some((r) => r.startsWith("FAIL")) ? 1 : 0;
