import { rename, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { preview } from "vite";

const image = "assets/previews/portfolio-preview.png";

async function capture(url, destinations) {
  const { chromium } = await import("playwright-core");
  const browser = await chromium.launch({ channel: process.env.PREVIEW_BROWSER || "chrome" });
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 860 },
      reducedMotion: "reduce"
    });
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on("pageerror", error => errors.push(error));
    await page.goto(url);
    await page.waitForSelector("#hero-name .depth-text__face");
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.querySelectorAll("#top img")].map(img => img.decode()));
    });
    // The portfolio appears in its own fan. Refresh that thumbnail before the final shot.
    const first = await page.screenshot();
    await page.locator(`#top img[src="/${image}"]`).evaluate(async (img, src) => {
      img.src = src;
      await img.decode();
    }, "data:image/png;base64," + first.toString("base64"));
    const png = await page.screenshot();
    if (errors.length) throw errors[0];
    for (const folder of destinations) {
      const file = join(folder, image);
      const temp = file + "." + process.pid + ".tmp";
      await writeFile(temp, png);
      await rename(temp, file);
    }
    console.log("[portfolio] Updated " + image);
  } finally {
    await browser.close();
  }
}

export function portfolioPreview() {
  let config;
  async function refresh(server, folders) {
    try {
      await capture(server.resolvedUrls.local[0], folders);
      server.ws?.send({ type: "custom", event: "portfolio:updated", data: Date.now() });
    } catch (error) {
      config.logger.warn("[portfolio] Keeping previous screenshot. " + error.message);
    }
  }
  return {
    name: "portfolio-preview",
    config: () => ({ server: { watch: { ignored: ["**/" + image + "*"] } } }),
    configResolved(resolved) { config = resolved; },
    configureServer(server) {
      let timer, running = false, pending = false, closed = false;
      function schedule() {
        clearTimeout(timer);
        timer = setTimeout(async () => {
          if (running) { pending = true; return; }
          running = true;
          await refresh(server, [config.publicDir]);
          running = false;
          if (pending && !closed) { pending = false; schedule(); }
        }, 800);
      }
      server.httpServer?.once("listening", schedule);
      server.watcher.on("change", file => {
        if (/\.(html|css|jsx?|svg|png|webp|jpe?g|woff2?)$/i.test(file) &&
            !file.replaceAll("\\", "/").endsWith(image)) schedule();
      });
      server.httpServer?.once("close", () => { closed = true; clearTimeout(timer); });
    },
    async closeBundle(error) {
      if (config.command !== "build" || error) return;
      const server = await preview({
        configFile: false,
        build: { outDir: config.build.outDir },
        preview: { host: "127.0.0.1", port: 0, open: false }
      });
      try {
        await refresh(server, [config.publicDir, config.build.outDir]);
      } finally {
        server.httpServer.close();
      }
    }
  };
}
