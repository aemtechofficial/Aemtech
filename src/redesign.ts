/* AEMTECH redesign v2 — cinematic motion layer.
   Content/routes untouched. Degrades gracefully without JS. */

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- 1. Full-bleed 3D gold particle globe ---------- */
type V3 = [number, number, number];
function initStage(hero: HTMLElement) {
  if (hero.querySelector(".rx-canvas")) return;
  const canvas = document.createElement("canvas");
  canvas.className = "rx-canvas";
  canvas.setAttribute("aria-hidden", "true");
  hero.prepend(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dense = window.innerWidth > 900;
  const saveData = (navigator as any).connection?.saveData;
  const dpr = Math.min(window.devicePixelRatio || 1, dense ? 1.5 : 1.2);
  // fibonacci sphere + lat/long lattice
  const pts: V3[] = [];
  const N = saveData ? 220 : dense ? 680 : window.innerWidth < 560 ? 260 : 400;
  const ga = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const t = ga * i;
    pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
  }
  const rings: V3[][] = [];
  for (let la = -3; la <= 3; la++) {
    const phi = (la / 4) * (Math.PI / 2);
    const ring: V3[] = [];
    for (let j = 0; j <= 56; j++) {
      const th = (j / 56) * Math.PI * 2;
      ring.push([Math.cos(phi) * Math.cos(th), Math.sin(phi), Math.cos(phi) * Math.sin(th)]);
    }
    rings.push(ring);
  }
  for (let lo = 0; lo < 6; lo++) {
    const th = (lo / 6) * Math.PI;
    const ring: V3[] = [];
    for (let j = 0; j <= 56; j++) {
      const phi = (j / 56) * Math.PI * 2;
      ring.push([Math.cos(phi) * Math.cos(th), Math.sin(phi), Math.cos(phi) * Math.sin(th)]);
    }
    rings.push(ring);
  }
  let W = 0, H = 0;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    W = Math.max(320, r.width); H = Math.max(320, r.height);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  };
  resize();
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  let mx = 0, my = 0, tx = 0, ty = 0, rot = 0.5;
  const onMove = (e: PointerEvent) => {
    tx = (e.clientX / window.innerWidth - 0.5) * 2;
    ty = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  if (fine()) window.addEventListener("pointermove", onMove, { passive: true });
  let visible = true;
  const io = new IntersectionObserver((es) => es.forEach((e) => (visible = e.isIntersecting)), { threshold: 0.02 });
  io.observe(canvas);
  const project = (p: V3, cy: number, sy: number, cxr: number, sxr: number) => {
    const x1 = p[0] * cy + p[2] * sy;
    const z1 = -p[0] * sy + p[2] * cy;
    const y2 = p[1] * cxr - z1 * sxr;
    const z2 = p[1] * sxr + z1 * cxr;
    const s = 1 / (2.05 - z2 * 0.6);
    return { x: x1 * s, y: y2 * s, z: z2 };
  };
  let last = performance.now();
  const draw = (now: number) => {
    if (!canvas.isConnected) { ro.disconnect(); io.disconnect(); window.removeEventListener("pointermove", onMove); return; }
    if (!reduced()) requestAnimationFrame(draw);
    if (!visible || document.hidden) { last = now; return; }
    const dt = Math.min(50, now - last); last = now;
    if (!reduced()) rot += dt * 0.00013;
    mx += (tx - mx) * 0.04; my += (ty - my) * 0.04;
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const cx = w * (dense ? 0.72 : 0.5) + mx * 26 * dpr;
    const cy = h * (dense ? 0.46 : 0.34) + my * 18 * dpr;
    const R = Math.min(w, h) * (dense ? 0.6 : 0.5);
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.5);
    glow.addColorStop(0, "rgba(245,197,66,0.13)");
    glow.addColorStop(0.55, "rgba(245,197,66,0.05)");
    glow.addColorStop(1, "rgba(245,197,66,0)");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);
    const ay = rot + mx * 0.5, ax = 0.38 + my * 0.22;
    const cyv = Math.cos(ay), syv = Math.sin(ay), cxv = Math.cos(ax), sxv = Math.sin(ax);
    // rings
    ctx.lineWidth = Math.max(1, dpr * 0.7);
    for (const ring of rings) {
      for (let j = 0; j < ring.length - 1; j++) {
        const a = project(ring[j], cyv, syv, cxv, sxv);
        const b = project(ring[j + 1], cyv, syv, cxv, sxv);
        const depth = (a.z + b.z) / 2;
        ctx.strokeStyle = `rgba(245,197,66,${(0.06 + ((depth + 1) / 2) * 0.38).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(cx + a.x * R * 2, cy + a.y * R * 2);
        ctx.lineTo(cx + b.x * R * 2, cy + b.y * R * 2);
        ctx.stroke();
      }
    }
    // particles
    for (const p of pts) {
      const q = project(p, cyv, syv, cxv, sxv);
      const depth = (q.z + 1) / 2;
      const rad = (0.7 + depth * 1.9) * dpr;
      ctx.fillStyle = `rgba(255,226,130,${(0.14 + depth * 0.76).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(cx + q.x * R * 2, cy + q.y * R * 2, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    // orbit ring + satellite
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(-0.3 + mx * 0.08); ctx.scale(1, 0.32);
    ctx.strokeStyle = "rgba(245,197,66,0.55)"; ctx.lineWidth = Math.max(1, dpr);
    ctx.beginPath(); ctx.arc(0, 0, R * 1.18, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "rgba(245,197,66,0.14)";
    ctx.beginPath(); ctx.arc(0, 0, R * 1.34, 0, Math.PI * 2); ctx.stroke();
    const sa = now * 0.0004;
    ctx.fillStyle = "rgba(255,236,170,0.98)";
    ctx.beginPath(); ctx.arc(Math.cos(sa) * R * 1.18, Math.sin(sa) * R * 1.18, 3.4 * dpr, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };
  requestAnimationFrame(draw);
}

/* ---------- 2. Custom cursor dot + ring ---------- */
function initCursor() {
  if (!fine() || reduced() || document.querySelector(".rx-cursor")) return;
  const dot = document.createElement("div"); dot.className = "rx-cursor";
  const ring = document.createElement("div"); ring.className = "rx-cursor-ring";
  dot.setAttribute("aria-hidden", "true"); ring.setAttribute("aria-hidden", "true");
  document.body.append(dot, ring);
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
  addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY;
    dot.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
    const hot = (e.target as HTMLElement).closest("a,button,.service-card-premium,.portfolio-card-premium");
    ring.classList.toggle("hot", !!hot);
  }, { passive: true });
  const loop = () => {
    if (!document.hidden) { rx += (x - rx) * 0.16; ry += (y - ry) * 0.16; }
    ring.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ---------- 3. Magnetic buttons + tilt/glare ---------- */
const TILT = ".cmd-wrap,.service-card-premium,.why-card-premium,.ps-card,.cs-card,.price-card,.blog-card,.team-card,.service-card,.testimonial-panel,.fp-frame,.portfolio-feature,.accordion-item";
function initPointerFx() {
  if (!fine() || reduced()) return;
  let tiltEl: HTMLElement | null = null;
  let magEl: HTMLElement | null = null;
  let queued: PointerEvent | null = null;
  document.addEventListener("pointermove", (ev) => {
    if (queued) { queued = ev; return; }
    queued = ev;
    requestAnimationFrame(() => { const e = queued!; queued = null;
    const t = e.target as HTMLElement;
    const card = t.closest(TILT) as HTMLElement | null;
    if (card !== tiltEl) {
      if (tiltEl) { tiltEl.style.transform = ""; tiltEl.classList.remove("rx-tilting"); }
      tiltEl = card;
      if (tiltEl) tiltEl.classList.add("rx-tilting");
    }
    if (tiltEl) {
      const r = tiltEl.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      tiltEl.style.setProperty("--gx", `${px * 100}%`);
      tiltEl.style.setProperty("--gy", `${py * 100}%`);
      tiltEl.style.transform = `perspective(1100px) rotateX(${((0.5 - py) * 7).toFixed(2)}deg) rotateY(${((px - 0.5) * 9).toFixed(2)}deg) translateY(-4px)`;
    }
    const btn = t.closest(".btn-gold,.nav-cta") as HTMLElement | null;
    if (btn !== magEl) { if (magEl) magEl.style.transform = ""; magEl = btn; }
    if (magEl) {
      const r = magEl.getBoundingClientRect();
      magEl.style.transform = `translate(${((e.clientX - r.left) / r.width - 0.5) * 10}px,${((e.clientY - r.top) / r.height - 0.5) * 8 - 2}px)`;
    }
    });
  }, { passive: true });
  document.addEventListener("pointerleave", () => {
    if (tiltEl) { tiltEl.style.transform = ""; tiltEl.classList.remove("rx-tilting"); tiltEl = null; }
    if (magEl) { magEl.style.transform = ""; magEl = null; }
  });
}

/* ---------- 4. Section numbers, stagger, parallax, process progress ---------- */
let parEls: HTMLElement[] = [];
function decorate() {
  parEls = [...document.querySelectorAll<HTMLElement>(".pcp-visual-img img,.fp-image,.pf-visual,.blog-card-top img,.page-hero")];
  document.querySelectorAll<HTMLImageElement>("img:not([loading])").forEach((img) => {
    if (!img.closest(".hero")) { img.loading = "lazy"; img.decoding = "async"; }
  });
  document.querySelectorAll<HTMLElement>("main section, .page-wrapper section").forEach((sec, i) => {
    if (!sec.dataset.rxNum && sec.querySelector("h2")) sec.dataset.rxNum = String(i + 1).padStart(2, "0");
  });
  document.querySelectorAll<HTMLElement>(".services-grid-premium,.why-grid,.portfolio-grid-premium,.process-timeline,.blog-grid,.stats-row").forEach((grid) => {
    [...grid.children].forEach((child, i) => (child as HTMLElement).style.setProperty("--d", `${Math.min(i, 8) * 70}ms`));
  });
}
function initScrollFx() {
  decorate();
  if (reduced()) return;
  let ticking = false;
  const onScroll = () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const vh = innerHeight;
      parEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.setProperty("--par", `${(-p * 26).toFixed(1)}px`);
      });
      const tl = document.querySelector<HTMLElement>(".process-timeline");
      if (tl) {
        const r = tl.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / r.height));
        tl.style.setProperty("--prog", `${p * 100}%`);
      }
      const giant = document.querySelector<HTMLElement>(".rx-hero-giant");
      if (giant) giant.style.transform = `translate3d(0,${scrollY * 0.22}px,0)`;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function boot() {
  const hero = document.querySelector<HTMLElement>(".hero");
  if (hero) initStage(hero);
  decorate();
}
initCursor();
initPointerFx();
initScrollFx();
boot();
// SPA page swaps: re-run decoration/stage when DOM changes
let pending = false;
new MutationObserver(() => {
  if (pending) return; pending = true;
  setTimeout(() => { pending = false; boot(); }, 140);
}).observe(document.body, { childList: true, subtree: true });
