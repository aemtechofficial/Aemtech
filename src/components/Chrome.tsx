import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BRAND, NAV } from "@/data";
import { store } from "@/store";
import { cn } from "@/utils/cn";

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.93 9.93 0 1 0 12.04 2Zm0 1.8a8.13 8.13 0 1 1-4.3 15.05l-.3-.18-3 .87.9-2.93-.2-.31A8.13 8.13 0 0 1 12.04 3.8Zm-3 3.9c-.2 0-.5.07-.75.35-.26.28-1 .98-1 2.4s1.03 2.78 1.17 2.97c.15.2 2 3.2 4.95 4.36 2.45.97 2.95.78 3.48.73.53-.05 1.7-.7 1.94-1.37.24-.68.24-1.26.17-1.38-.07-.12-.27-.2-.56-.34-.3-.15-1.7-.84-1.97-.94-.27-.1-.46-.15-.66.15-.2.3-.76.94-.93 1.13-.17.2-.34.22-.63.07-.3-.15-1.24-.46-2.36-1.46-.87-.78-1.46-1.74-1.63-2.04-.17-.3-.02-.45.13-.6.13-.13.3-.34.44-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.66-1.6-.9-2.18-.24-.57-.48-.5-.66-.5Z" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function navigate(path: string) {
  if (window.location.pathname !== path) window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0 });
}
export function go(id: string) {
  if (id.startsWith("/")) { navigate(id); return; }
  if (window.location.pathname !== "/") { navigate("/"); setTimeout(() => go(id), 80); return; }
  const el = id === "top" ? null : document.getElementById(id);
  window.scrollTo({ top: el ? el.getBoundingClientRect().top + window.scrollY - 70 : 0, behavior: "smooth" });
}

export function Logo({ className }: { className?: string }) {
  return (
    <button onClick={() => go("/")}  className={cn("group flex min-h-11 items-center gap-2.5", className)} aria-label="AEMTECH home">
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-gold-soft via-gold to-gold-deep text-[15px] font-extrabold text-ink shadow-[0_0_30px_-4px_rgba(245,197,66,0.8)] transition-transform duration-500 group-hover:rotate-[360deg]">
        A
      </span>
      <span className="text-xl font-extrabold tracking-[0.18em]">
        AEM<span className="text-gold">TECH</span>
      </span>
    </button>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const on = () => {
      setSolid(window.scrollY > 30);
      const path = window.location.pathname;
      let cur = "/";
      for (const n of NAV) if (n.id !== "/" && path.startsWith(n.id)) cur = n.id;
      setActive(cur);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          solid ? "py-3" : "py-5",
        )}
      >
        <div
          className={cn(
            "mx-auto flex w-[min(1240px,calc(100%-24px))] items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-6",
            solid ? "glass-dark shadow-[0_10px_50px_-10px_rgba(0,0,0,0.8)]" : "border border-transparent",
          )}
        >
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.slice(1).map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className={cn(
                  "relative inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active === n.id ? "text-gold" : "text-zinc-300 hover:text-white",
                )}
              >
                {n.label}
                {active === n.id && <span className="absolute inset-x-4 -bottom-0.5 h-px bg-gold" />}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button
              onClick={() => go("/contact")}
              className="btn-gold hidden min-h-11 items-center gap-1.5 rounded-full px-5 py-2.5 text-sm sm:inline-flex"
            >
              Start a project <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 lg:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col items-center justify-center gap-2 bg-ink/95 backdrop-blur-xl transition-all duration-500 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        {NAV.map((n, i) => (
          <button
            key={n.id}
            onClick={() => {
              setOpen(false);
              setTimeout(() => go(n.id), 200);
            }}
            className="grid min-h-11 place-items-center text-3xl font-bold text-white transition-all hover:text-gold"
            style={{
              transform: open ? "none" : "translateY(30px) rotateX(40deg)",
              transition: `transform .6s ${i * 50}ms, color .2s`,
            }}
          >
            {n.label}
          </button>
        ))}
      </div>
    </>
  );
}

export function Progress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? window.scrollY / h : 0);
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent">
        <div
          className="h-full origin-left bg-gradient-to-r from-gold-deep via-gold to-gold-soft shadow-[0_0_14px_#f5c542]"
          style={{ transform: `scaleX(${p})` }}
        />
      </div>
      {/* stage dots */}
      <div className="fixed top-1/2 right-2 z-40 hidden -translate-y-1/2 flex-col xl:flex">
        {[["top","Home"],["services","Services"],["work","Work"],["process","Process"],["why","Why Us"],["faq","FAQ"],["contact","Contact"]].map(([id,label]) => (
          <button key={id} onClick={() => go(id)} aria-label={label} className="group relative grid h-11 w-11 place-items-center">
            <span className="h-1.5 w-1.5 rounded-full bg-white/30 transition-all group-hover:scale-150 group-hover:bg-gold" />
            <span className="pointer-events-none absolute right-6 rounded-md bg-black/80 px-2 py-0.5 text-[10px] whitespace-nowrap text-gold opacity-0 transition-opacity group-hover:opacity-100">
              {label}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}

export function Cursor() {
  useEffect(() => {
    const el = document.getElementById("cursor-glow");
    const on = (e: PointerEvent) => {
      store.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      store.mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
      if (el && e.pointerType !== "touch") el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    };
    const onResize = () => {
      store.isMobile = window.innerWidth < 900;
    };
    window.addEventListener("pointermove", on);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("pointermove", on);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return (
    <div
      id="cursor-glow"
      className="pointer-events-none fixed top-0 left-0 z-30 hidden h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(245,197,66,0.12),transparent_65%)] md:block"
    />
  );
}

export function Floating() {
  return (
    <a
      href={`https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent("Hi AEMTECH, I'd like to discuss a project.")}`}
      target="_blank"
      rel="noreferrer"
      className="fixed right-4 bottom-[max(5.5rem,env(safe-area-inset-bottom))] sm:bottom-5 z-50 flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-semibold text-black shadow-[0_10px_40px_-8px_rgba(37,211,102,0.7)] transition-transform hover:scale-105 sm:right-auto sm:left-5 sm:h-auto sm:w-auto sm:px-4 sm:py-3"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon />
      <span className="hidden sm:inline">WhatsApp us</span>
    </a>
  );
}

export function Loader({ done }: { done: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t0 = performance.now();
    let raf = 0;
    const run = (t: number) => {
      const p = Math.min(1, (t - t0) / 700);
      setN(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(run);
    };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div
      className={cn(
        "loader-auto-out fixed inset-0 z-[100] grid place-items-center bg-ink transition-all duration-500",
        done ? "pointer-events-none scale-110 opacity-0" : "opacity-100",
      )}
    >
      <div className="flex flex-col items-center gap-8" style={{ perspective: 800 }}>
        <div className="relative grid h-40 w-40 place-items-center">
          <div className="absolute inset-0 rounded-full border border-gold/40" style={{ animation: "spin-slow 3s linear infinite", transform: "rotateX(70deg)" }} />
          <div className="absolute inset-4 rounded-full border border-gold/60 [animation:spin-slow_2s_linear_infinite_reverse]" />
          <div className="absolute inset-10 rounded-full border border-dashed border-gold/50 [animation:spin-slow_5s_linear_infinite]" />
          <div className="gold-text text-5xl font-extrabold">A</div>
        </div>
        <div className="text-xs font-semibold tracking-[0.5em] text-zinc-300">AEMTECH</div>
        <div className="h-[2px] w-48 overflow-hidden rounded bg-white/10">
          <div className="h-full bg-gradient-to-r from-gold-deep to-gold-soft" style={{ width: `${n}%` }} />
        </div>
        <div className="text-[10px] tracking-[0.4em] text-gold">{n}%</div>
      </div>
    </div>
  );
}
