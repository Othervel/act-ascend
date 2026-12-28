// Renders public/og.png and og-trap.png (link previews) and the app icons from scripts/brand-images.html.
// Run after changing the brand: node scripts/brand-images.cjs
const path = require("path");
const { chromium } = require("playwright");

(async () => {
  const pub = path.join(__dirname, "..", "public");
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 1200 } });
  await p.goto("file://" + path.join(__dirname, "brand-images.html"));
  await p.evaluate(() => document.fonts.ready);
  await p.locator("#og").screenshot({ path: path.join(pub, "og.png") });
  await p.locator("#og-trap").screenshot({ path: path.join(pub, "og-trap.png") });
  for (const size of [512, 192, 180]) {
    const name = size === 180 ? "apple-touch-icon.png" : `icon-${size}.png`;
    await p.setViewportSize({ width: 512, height: 512 });
    const shot = await p.locator("#icon").screenshot();
    const q = await b.newPage({ viewport: { width: size, height: size } });
    await q.setContent(`<body style="margin:0"><img style="width:${size}px;height:${size}px;display:block" src="data:image/png;base64,${shot.toString("base64")}">`);
    await q.screenshot({ path: path.join(pub, name) });
    await q.close();
  }
  await b.close();
  console.log("wrote og.png, og-trap.png, icon-512.png, icon-192.png, apple-touch-icon.png");
})();
