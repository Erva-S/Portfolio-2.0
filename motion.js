// Draw a small luminance field, then composite stationary, fine grain at CSS resolution.
function silk(canvas, motion) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return () => {};
  const field = document.createElement("canvas");
  field.width = 400;
  field.height = 260;
  const surface = field.getContext("2d");
  const pixels = surface.createImageData(field.width, field.height);
  const tile = document.createElement("canvas");
  tile.width = tile.height = 192;
  const grain = tile.getContext("2d");
  const noise = grain.createImageData(192, 192);
  for (let i = 0; i < noise.data.length; i += 4) {
    noise.data.fill(Math.random() > .5 ? 255 : 0, i, i + 3);
    noise.data[i + 3] = Math.random() * 14;
  }
  grain.putImageData(noise, 0, 0);
  const pattern = ctx.createPattern(tile, "repeat");
  let frame, last = -100, visible = false;
  const bell = x => 1 / (1 + x * x);
  const ripples = new Float32Array(field.height);
  function draw(t) {
    const phase = Math.sin(t * .00055);
    const drift = Math.cos(t * .00038);
    for (let row = 0; row < field.height; row++) {
      ripples[row] = .11 * Math.sin(row / field.height * 8 + phase);
    }
    for (let col = 0; col < field.width; col++) {
      const x = col / field.width;
      const arc = .09 + 1.64 * (x - .81 + .08 * phase) ** 2 + .06 * drift;
      const fold = .37 + .13 * Math.cos(6 * x + phase) - .35 * x;
      const crest = .14 + .055 * Math.sin(x * 13 + phase);
      const edge = .08 + .05 * Math.sin(11 * x + drift);
      for (let row = 0; row < field.height; row++) {
        const y = row / field.height;
        const d = y - arc;
        const ripple = x + ripples[row] - edge;
        const light = .62 * bell(d * 155) + .26 * bell((d - .015) * 28)
          - .29 * bell((d - .048) * 23) + .58 * bell((d + crest) * 13)
          + .58 * bell((y - fold) * 27) * (1 - x)
          + .52 * bell(ripple * 19) + .65 * bell((ripple - .92) * 20)
          + .34 * bell((x - .56 - .38 * y + .05 * drift) * 13) * y;
        const v = Math.max(0, light);
        const i = (row * field.width + col) * 4;
        pixels.data[i] = 59 + light * 135;
        pixels.data[i + 1] = 4 + v * v * 93;
        pixels.data[i + 2] = 10 + v * 43;
        pixels.data[i + 3] = 255;
      }
    }
    surface.putImageData(pixels, 0, 0);
    ctx.drawImage(field, 0, 0, canvas.width, canvas.height);
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  function tick(now) {
    if (now - last >= 32) {
      draw(now);
      last = now;
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !motion.matches && !document.hidden) frame = requestAnimationFrame(tick);
  }
  const size = new ResizeObserver(() => {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    draw(performance.now());
  });
  size.observe(canvas);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(canvas);
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  return () => {
    cancelAnimationFrame(frame);
    size.disconnect();
    observer.disconnect();
    document.removeEventListener("visibilitychange", sync);
    motion.removeEventListener("change", sync);
  };
}

export function mountMotion() {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const ribbon = document.querySelector(".ribbon-track span");
  // Keep wide screens filled while each repeat moves by one phrase pair.
  const repeats = Array.from({ length: ribbon ? 4 : 0 }, () => {
    const copy = ribbon.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    return copy;
  });
  ribbon?.after(...repeats);
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
      else if (entry.boundingClientRect.top >= innerHeight || entry.target.id === "hero-name")
        entry.target.classList.remove("is-visible");
    }
  }, { rootMargin: "0px 0px -4%" });
  document.querySelectorAll(".reveal, .availability-tagline").forEach(el => observer.observe(el));
  const archive = document.querySelector(".projects-archive-list");
  const cards = [...document.querySelectorAll(".archive-project-card")];
  // Tab can land on a control underneath a later card. Reveal its original row
  // without changing stacking order or moving an already visible control.
  function revealFocusedCard({ target }) {
    if (!target.matches(":focus-visible")) return;
    const card = target.closest(".archive-project-card");
    if (!card || getComputedStyle(card).position !== "sticky") return;
    const rect = target.getBoundingClientRect();
    if (card.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2))) return;
    const gap = parseFloat(getComputedStyle(archive).rowGap);
    const row = cards.indexOf(card) * (card.getBoundingClientRect().height + gap);
    const pin = parseFloat(getComputedStyle(card).top);
    window.scrollBy({ top: archive.getBoundingClientRect().top + row - pin, behavior: "instant" });
  }
  // Tall cards scroll until the last action is visible, then pin.
  const sizes = new ResizeObserver(entries => {
    for (const { target } of entries) {
      target.style.setProperty("--card-height", target.offsetHeight + "px");
    }
  });
  if (archive) {
    archive.style.setProperty("--project-count", cards.length);
    cards.forEach(card => sizes.observe(card));
    archive.addEventListener("focusin", revealFocusedCard);
  }
  const canvas = document.querySelector(".silk");
  const stop = canvas && silk(canvas, motion);
  return () => {
    archive?.removeEventListener("focusin", revealFocusedCard);
    sizes.disconnect();
    stop?.();
    observer.disconnect();
    repeats.forEach(copy => copy.remove());
  };
}
