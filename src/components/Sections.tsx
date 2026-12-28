import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Compass,
  Code2,
  Gem,
  LifeBuoy,
  Mail,
  MapPin,
  Megaphone,
  Palette,
  PenTool,
  Phone,
  Plus,
  Search,
  Send,
  Share2,
  ShoppingBag,
  Zap,
} from "lucide-react";
import {
  BRAND,
  FAQ,
  GUARANTEES,
  MARQUEE,
  NAV,
  PROCESS,
  PROJECTS,
  SERVICES,
  STATS,
  WHY,
} from "@/data";
import { store } from "@/store";
import { cn } from "@/utils/cn";
import { Counter, Magnetic, Reveal, SectionHead, Tilt } from "./ui";
import { InstagramIcon, Logo, WhatsAppIcon, go } from "./Chrome";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Compass,
  Gem,
  Palette,
  Share2,
  Megaphone,
  PenTool,
  Code2,
  ShoppingBag,
  Search,
  Zap,
  LifeBuoy,
};

const wrap = "relative mx-auto w-[min(1240px,calc(100%-32px))]";

/* ============ HERO ============ */
export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center pt-28 pb-20">
      <div className={wrap}>
        <div className="max-w-2xl rounded-3xl bg-black/35 p-1 backdrop-blur-[2px] lg:max-w-[46rem] lg:bg-transparent lg:backdrop-blur-0">
          <Reveal>
            <div className="glass inline-flex max-w-full items-center gap-2.5 rounded-full px-4 py-2 text-[11px] font-medium whitespace-nowrap text-zinc-200 sm:text-xs">
              <span className="pulse-dot h-2 w-2 rounded-full bg-gold" />
              Accepting new creative and marketing projects
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-7 text-[clamp(2.3rem,5.4vw,4.5rem)] leading-[1.02] font-extrabold tracking-tight">
              Creative that <span className="gold-text">commands</span> attention.
              <br />
              Marketing that <span className="stroke-text">compounds.</span>
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              AEMTECH is a premium creative and marketing agency in Karachi — helping ambitious Pakistani and
              international brands grow through strategy, identity, content, campaigns and digital experiences.
            </p>
          </Reveal>
          <Reveal delay={340}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Magnetic>
                <button onClick={() => go("contact")} className="btn-gold inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm">
                  Start a project <ArrowRight className="h-4 w-4" />
                </button>
              </Magnetic>
              <Magnetic>
                <button onClick={() => go("work")} className="btn-ghost inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-medium">
                  View our work <ArrowUpRight className="h-4 w-4" />
                </button>
              </Magnetic>
            </div>
          </Reveal>
          <Reveal delay={460}>
            <div className="glass mt-12 grid max-w-xl grid-cols-3 divide-x divide-white/10 rounded-2xl py-4">
              {[
                ["10+", "Projects delivered"],
                ["100%", "Client satisfaction"],
                ["12hr", "Avg reply time"],
              ].map(([a, b]) => (
                <div key={a} className="px-4 text-center sm:px-6 sm:text-left">
                  <div className="gold-text text-2xl font-bold sm:text-3xl">{a}</div>
                  <div className="mt-1 text-[10px] leading-tight text-zinc-400 sm:text-xs">{b}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.35em] text-zinc-400 uppercase md:flex">
        Scroll to fly through
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-4 bg-gold [animation:floaty_1.6s_ease-in-out_infinite]" />
        </span>
      </div>
    </section>
  );
}

/* ============ MARQUEE ============ */
export function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="relative z-10 -rotate-1 border-y border-gold/20 bg-black/60 py-5 backdrop-blur-md">
      <div className="overflow-hidden">
        <div className="marquee-track flex items-center gap-10">
          {items.concat(items).map((t, i) => (
            <div key={i} className="flex items-center gap-10">
              <span className={cn("text-3xl font-extrabold tracking-tight whitespace-nowrap uppercase sm:text-5xl", i % 2 ? "stroke-text" : "text-white")}>
                {t}
              </span>
              <span className="text-gold">✦</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============ ABOUT ============ */
export function About() {
  const steps = [
    { y: "Institute", t: "Born in Karachi", d: "AEMTECH started as an institute teaching digital skills, web development, design and digital marketing." },
    { y: "Growth", t: "Full creative agency", d: "Added social media, content systems, digital campaigns and growth-focused marketing services." },
    { y: "Today", t: "Karachi, clients worldwide", d: "Premium creative and digital work from Karachi for ambitious brands worldwide." },
  ];
  return (
    <section className="relative py-28" id="about">
      <div className={wrap}>
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <SectionHead
              eyebrow="About AEMTECH"
              title="One direction across"
              accent="every touchpoint."
              desc="From brand identity and campaign design to social media, digital marketing, websites and ecommerce, AEMTECH connects everything under one clear direction. Strong aesthetics matter — but the work must also support attention, trust, conversion and growth."
            />
            <Reveal delay={120}>
              <div className="glass flex items-center gap-4 rounded-2xl p-5">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold-soft to-gold-deep text-lg font-extrabold text-ink">
                  FF
                </div>
                <div>
                  <div className="font-semibold">{BRAND.founder}</div>
                  <div className="text-sm text-gold">Founder &amp; Creative Director</div>
                  <div className="mt-1 text-xs text-zinc-400">Shopify · Performance marketing · Branding · AI-powered creative</div>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="relative space-y-4" style={{ perspective: 1200 }}>
            {steps.map((s, i) => (
              <Reveal key={s.y} delay={i * 120}>
                <Tilt className="glass rounded-2xl p-6" max={8} style={{ marginLeft: `${i * 22}px` }}>
                  <div className="flex items-start gap-5">
                    <div className="gold-text text-2xl font-extrabold">{s.y}</div>
                    <div>
                      <div className="font-semibold">{s.t}</div>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-400">{s.d}</p>
                    </div>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ SERVICES ============ */
export function Services() {
  return (
    <section className="relative py-28" id="services">
      <div className={wrap}>
        <div className="lg:pl-[26%]">
          <SectionHead
            eyebrow="What we do"
            title="Twelve disciplines."
            accent="One studio."
            desc="Strategy, original creative work, marketing thinking and technical execution — built into a consistent brand system rather than disconnected deliverables."
          />
        </div>
        <div className="lg:pl-[26%]" style={{ perspective: 1400 }}>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {SERVICES.map((s, i) => {
              const Icon = ICONS[s.icon] ?? Compass;
              return (
                <Reveal key={s.title} delay={(i % 3) * 90}>
                  <a href={`/services/${s.slug}`} className="block h-full">
                  <Tilt className="glass-dark group h-full rounded-2xl p-6 hover:border-gold/50">
                    <div className="mb-5 flex items-center justify-between" style={{ transform: "translateZ(30px)" }}>
                      <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-gold/25 to-gold/5 text-gold ring-1 ring-gold/30 transition-all duration-500 group-hover:bg-gold group-hover:text-ink group-hover:shadow-[0_0_30px_rgba(245,197,66,0.6)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-semibold text-zinc-600">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="text-lg leading-snug font-semibold" style={{ transform: "translateZ(24px)" }}>
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {s.tags.map((t) => (
                        <span key={t} className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] tracking-wide text-zinc-400">
                          {t}
                        </span>
                      ))}
                    </div>
                  </Tilt>
                  </a>
                </Reveal>
              );
            })}
            <Reveal delay={180}>
              <Tilt className="relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-gold-soft via-gold to-gold-deep p-6 text-ink">
                <div className="text-xs font-bold tracking-[0.2em] uppercase">Not sure where to start?</div>
                <div>
                  <h3 className="text-2xl leading-tight font-extrabold">Let's scope it in plain language.</h3>
                  <button onClick={() => go("contact")} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-gold">
                    Talk to us <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </Tilt>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ WORK ============ */
function MonoCard({ i, className }: { i: number; className?: string }) {
  const p = PROJECTS[i];
  return (
    <div
      className={cn("relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl", className)}
      style={{ background: `linear-gradient(135deg, ${p.bg[0]}, ${p.bg[1]})`, boxShadow: `inset 0 0 0 1px ${p.accent}55` }}
    >
      {[1, 2, 3, 4].map((r) => (
        <span key={r} className="absolute rounded-full border" style={{ width: r * 90, height: r * 90, borderColor: `${p.accent}33` }} />
      ))}
      {p.logo ? (
        p.logoCrop ? (
          <span
            className="relative block w-[min(56%,380px)] overflow-hidden"
            style={{ aspectRatio: `${p.logoCrop[2] * 16} / ${p.logoCrop[3] * 9}`, filter: `drop-shadow(0 0 34px ${p.accent}66)`, mixBlendMode: "screen" }}
          >
            <img
              src={p.logo}
              alt={`${p.name} logo`}
              loading="lazy"
              decoding="async"
              className="absolute max-w-none"
              style={{
                maxWidth: "none",
                width: `${100 / p.logoCrop[2]}%`,
                left: `${(-p.logoCrop[0] / p.logoCrop[2]) * 100}%`,
                top: `${(-p.logoCrop[1] / p.logoCrop[3]) * 100}%`,
              }}
            />
          </span>
        ) : (
          <img
            src={p.logo}
            alt={`${p.name} logo`}
            loading="lazy"
            decoding="async"
            className="relative max-h-[72%] w-[min(72%,460px)] object-contain"
            style={{ filter: `drop-shadow(0 0 34px ${p.accent}66)` }}
          />
        )
      ) : (
        <span className="relative text-6xl font-extrabold" style={{ color: p.fg, textShadow: `0 0 40px ${p.accent}` }}>{p.mono}</span>
      )}
    </div>
  );
}

export function Work() {
  const [a, setA] = useState(0);
  const pick = (i: number) => {
    setA(i);
    store.activeProject = i;
  };
  const p = PROJECTS[a];
  return (
    <section className="relative py-28" id="work">
      <div className={wrap}>
        <SectionHead
          eyebrow="Selected work"
          title="Identities, stores &"
          accent="platforms."
          desc="Selected creative and marketing work across identity, content, websites and ecommerce. Spin the 3D carousel by choosing a project."
        />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
          <div>
            <Reveal>
              <div className="mb-5 flex flex-wrap gap-2">
                {PROJECTS.map((x, i) => (
                  <button
                    key={x.slug}
                    onClick={() => pick(i)}
                    onMouseEnter={() => pick(i)}
                    className={cn(
                      "min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-all",
                      a === i ? "border-gold bg-gold text-ink shadow-[0_0_30px_-4px_rgba(245,197,66,0.7)]" : "border-white/15 bg-black/40 text-zinc-300 hover:border-gold/60",
                    )}
                  >
                    {x.name}
                  </button>
                ))}
              </div>
            </Reveal>
            <Reveal delay={100}>
              <Tilt className="glass-dark rounded-3xl p-6 sm:p-8" max={5}>
                <div key={p.slug} className="animate-[fadeUp_.6s_ease]">
                  <MonoCard i={a} className="mb-6" />
                  <div className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: p.accent }}>
                    {p.category}
                  </div>
                  <h3 className="mt-2 text-3xl font-extrabold sm:text-4xl">{p.name}</h3>
                  <p className="mt-1 text-zinc-300 italic">{p.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">{p.desc}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.deliverables.map((d) => (
                      <span key={d} className="flex items-center gap-1.5 rounded-full px-3 py-1 text-xs" style={{ background: `${p.accent}18`, color: p.fg, border: `1px solid ${p.accent}44` }}>
                        <Check className="h-3 w-3" /> {d}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 flex items-center justify-between">
                    <div className="text-xs text-zinc-500">
                      {String(a + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
                    </div>
                    <span className="flex items-center gap-5">
                      <a href={`/case-studies/${p.slug}`} className="inline-flex min-h-11 items-center gap-1.5 py-2 text-sm font-semibold text-white hover:text-gold">Case study <ArrowUpRight className="h-4 w-4" /></a>
                      <button onClick={() => pick((a + 1) % PROJECTS.length)} className="inline-flex min-h-11 items-center gap-2 py-2 text-sm font-semibold text-gold hover:gap-3">
                        Next project <ArrowRight className="h-4 w-4 transition-all" />
                      </button>
                    </span>
                  </div>
                </div>
              </Tilt>
            </Reveal>
          </div>
          <div className="hidden lg:block" />
        </div>
      </div>
    </section>
  );
}

/* ============ PROCESS ============ */
export function Process() {
  return (
    <section className="relative py-28" id="process">
      <div className={wrap}>
        <div className="lg:pl-[34%]">
          <SectionHead eyebrow="How we work" title="A phased roadmap," accent="never guesswork." desc="Every identity, visual, campaign and digital experience starts with your positioning, audience and business objective." />
        </div>
        <div className="relative lg:pl-[34%]" style={{ perspective: 1400 }}>
          <div className="absolute top-2 bottom-2 left-6 w-px bg-gradient-to-b from-gold via-gold/30 to-transparent lg:left-[calc(34%+24px)]" />
          <div className="space-y-6">
            {PROCESS.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="relative pl-16">
                  <div className="absolute top-3 left-0 grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-gold-soft to-gold-deep text-sm font-extrabold text-ink shadow-[0_0_30px_rgba(245,197,66,0.6)]">
                    {s.n}
                  </div>
                  <Tilt className="glass-dark rounded-2xl p-6" max={7}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-2xl font-bold">{s.title}</h3>
                      <span className="rounded-full border border-gold/30 px-3 py-1 text-[11px] tracking-wider text-gold">{s.meta}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">{s.desc}</p>
                  </Tilt>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ WHY ============ */
export function Why() {
  return (
    <section className="relative py-28" id="why-inner">
      <div className={wrap}>
        <SectionHead eyebrow="Why AEMTECH" title="Premium thinking." accent="Founder-level care." desc="Fast websites, fast communication, fast delivery. We respect your time because we value ours." />
        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]" style={{ perspective: 1400 }}>
          <div className="grid gap-4 sm:grid-cols-2">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i * 90}>
                <Tilt className="glass-dark h-full rounded-2xl p-6">
                  <div className="gold-text text-5xl font-extrabold" style={{ transform: "translateZ(40px)" }}>
                    {w.n}
                  </div>
                  <div className="mt-3 text-lg font-semibold">{w.title}</div>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">{w.desc}</p>
                </Tilt>
              </Reveal>
            ))}
          </div>
          <div className="hidden lg:block" />
        </div>

        <Reveal className="mt-8">
          <div className="glass-dark grid grid-cols-2 gap-6 rounded-3xl p-8 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="gold-text text-4xl font-extrabold sm:text-5xl">
                  <Counter to={s.value} prefix={s.prefix} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-xs text-zinc-400">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-8">
          <div className="grid gap-3 sm:grid-cols-2">
            {GUARANTEES.map((g) => (
              <div key={g} className="glass flex items-start gap-3 rounded-xl p-4 text-sm text-zinc-200">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold text-ink">
                  <Check className="h-3 w-3" />
                </span>
                {g}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============ FAQ ============ */
export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative py-28" id="faq">
      <div className={wrap}>
        <SectionHead center eyebrow="FAQ" title="Questions," accent="answered." />
        <div className="mx-auto max-w-3xl space-y-3">
          {FAQ.map((f, i) => (
            <Reveal key={f.q} delay={i * 60}>
              <div className={cn("glass-dark overflow-hidden rounded-2xl transition-colors", open === i && "border-gold/50")}>
                <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left">
                  <span className="font-semibold">{f.q}</span>
                  <Plus className={cn("h-5 w-5 shrink-0 text-gold transition-transform duration-300", open === i && "rotate-[135deg]")} />
                </button>
                <div className={cn("grid transition-all duration-500", open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-zinc-400">{f.a}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ CONTACT ============ */
export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", service: SERVICES[0].title, message: "" });
  const [sent, setSent] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi AEMTECH! I'm ${form.name} (${form.email}).\nService: ${form.service}\n\n${form.message}`;
    setSent(true);
    window.open(`https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(text)}`, "_blank");
  };

  const cards = [
    { Icon: Phone, k: "Call / WhatsApp", v: BRAND.phone, href: `tel:+${BRAND.phoneRaw}` },
    { Icon: Mail, k: "Email", v: BRAND.email, href: `mailto:${BRAND.email}` },
    { Icon: MapPin, k: "Studio", v: BRAND.location, href: undefined },
    { Icon: Clock, k: "Based in", v: BRAND.hours, href: undefined },
  ];
  const field =
    "min-h-12 w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-base text-white sm:text-sm outline-none transition-all placeholder:text-zinc-600 focus:border-gold focus:shadow-[0_0_0_3px_rgba(245,197,66,0.15)]";

  return (
    <section className="relative pt-28 pb-16" id="contact-inner">
      <div className={wrap}>
        <SectionHead center eyebrow="Let's talk" title="Ready to build a brand" accent="that moves?" desc="Send us a message, email or chat on WhatsApp. Average reply within 12 hours." />
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]" style={{ perspective: 1400 }}>
          <div className="space-y-3">
            {cards.map(({ Icon, k, v, href }, i) => (
              <Reveal key={k} delay={i * 80}>
                <Tilt max={6}>
                  <a
                    href={href}
                    className="glass-dark flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-gold/50"
                    {...(href ? {} : { onClick: (e) => e.preventDefault() })}
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold ring-1 ring-gold/30">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs tracking-wider text-zinc-500 uppercase">{k}</span>
                      <span className="block truncate font-medium">{v}</span>
                    </span>
                  </a>
                </Tilt>
              </Reveal>
            ))}
            <Reveal delay={360}>
              <div className="glass-dark rounded-2xl p-5">
                <div className="text-xs tracking-wider text-zinc-500 uppercase">Payments accepted</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Bank Transfer", "JazzCash", "Easypaisa", "PayPal", "Wise"].map((x) => (
                    <span key={x} className="rounded-full border border-gold/25 px-3 py-1 text-xs text-zinc-300">
                      {x}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-xs text-zinc-500">50% upfront to start, 50% on completion. Milestone plans for larger projects.</p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <Tilt max={3} className="glass-dark rounded-3xl p-6 sm:p-8">
              <form onSubmit={submit} className="space-y-4">
                <div className="mb-2 flex items-center gap-3">
                  <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <div className="text-sm font-semibold">Available for new projects</div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label htmlFor="contact-name" className="sr-only">Your name</label><input id="contact-name" name="name" autoComplete="name" required value={form.name} onChange={set("name")} placeholder="Your name" className={field} /></div>
                  <div><label htmlFor="contact-email" className="sr-only">Email address</label><input id="contact-email" name="email" autoComplete="email" required type="email" value={form.email} onChange={set("email")} placeholder="Email address" className={field} /></div>
                </div>
                <div><label htmlFor="contact-service" className="sr-only">Service you need</label><select id="contact-service" name="service" value={form.service} onChange={set("service")} className={field}>
                  {SERVICES.map((s) => (
                    <option key={s.title} className="bg-zinc-900">
                      {s.title}
                    </option>
                  ))}
                </select></div>
                <div><label htmlFor="contact-message" className="sr-only">Tell us about your project</label><textarea id="contact-message" name="message" required rows={5} value={form.message} onChange={set("message")} placeholder="Tell us about your brand, goals and timeline…" className={field} /></div>
                <button type="submit" className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm">
                  {sent ? "Opening WhatsApp…" : "Send via WhatsApp"} <Send className="h-4 w-4" />
                </button>
                <p className="text-center text-xs text-zinc-500">
                  Prefer email?{" "}
                  <a className="inline-flex min-h-11 items-center text-gold underline-offset-4 hover:underline" href={`mailto:${BRAND.email}?subject=${encodeURIComponent("New project enquiry")}`}>
                    {BRAND.email}
                  </a>
                </p>
              </form>
            </Tilt>
          </Reveal>
        </div>
      </div>
    </section>
  );
}


/* ============ FOUNDER ============ */
export function Founder() {
  return (
    <section className="relative py-28" id="team">
      <div className={wrap}>
        <SectionHead eyebrow="The person behind AEMTECH" title="Meet the" accent="Founder." />
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <Tilt className="glass-dark relative overflow-hidden rounded-3xl" max={6}>
              <img src="/images/founder.webp" alt="Fawaz Faisal, Founder and Creative Director at AEMTECH" width={1200} height={1500} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-2xl bg-black/70 px-5 py-4 backdrop-blur-md">
                <div><div className="font-bold">Fawaz Faisal</div><div className="text-xs text-gold">Founder &amp; Creative Director · Karachi</div></div>
                <div className="text-right"><div className="gold-text text-2xl font-extrabold">3+</div><div className="text-[10px] text-zinc-400">Years experience</div></div>
              </div>
            </Tilt>
          </Reveal>
          <Reveal delay={120}>
            <div className="glass-dark rounded-3xl p-7 sm:p-9">
              <p className="text-xl leading-relaxed font-medium">“Every business deserves premium creative, not just the big brands. My job is to give you that level of craft with none of the agency runaround.”</p>
              <p className="mt-5 leading-relaxed text-zinc-400">AEMTECH started as an institute teaching digital skills. That taught me what most agencies get wrong: pretty work with no thinking behind it. So I built the opposite. No juniors, no templates, no handoffs. I personally lead every project from initial brief to final delivery.</p>
              <div className="mt-7 grid grid-cols-2 gap-3">
                {[["AEMTECH Institute", "Digital Business & AI Master Program"], ["AEMTECH Digital Agency", "Shopify, performance marketing, branding, CRO"], ["10+ Projects", "Delivered with direct founder access"], ["Available", "For new projects"]].map(([a, b]) => (
                  <div key={a} className="glass rounded-xl p-4"><div className="text-sm font-semibold text-gold">{a}</div><div className="mt-1 text-xs leading-relaxed text-zinc-400">{b}</div></div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="/fawaz-faisal" className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm">Fawaz Faisal, Founder of AEMTECH <ArrowRight className="h-4 w-4" /></a>
                <a href="/contact" className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium">Work with me</a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============ FOOTER ============ */
export function Footer() {
  return (
    <footer className="relative border-t border-gold/15 bg-black/70 backdrop-blur-xl">
      <div className={cn(wrap, "py-14")}>
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              A premium creative and marketing agency helping ambitious brands grow through strategy, identity, content, campaigns and digital experiences.
            </p>
            <div className="mt-5 flex gap-3">
              <a href={BRAND.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-gold hover:text-gold">
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a href={`https://wa.me/${BRAND.phoneRaw}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-gold hover:text-gold">
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a href={`mailto:${BRAND.email}`} aria-label="Email" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-gold hover:text-gold">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div>
            <div className="mb-4 text-xs font-semibold tracking-[0.2em] text-gold uppercase">Explore</div>
            <ul className="space-y-2 text-sm text-zinc-400">
              {NAV.map((n) => (
                <li key={n.id}>
                  <button onClick={() => go(n.id)} className="inline-flex min-h-11 items-center transition-colors hover:text-white">
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mb-4 text-xs font-semibold tracking-[0.2em] text-gold uppercase">Services</div>
            <ul className="space-y-2 text-sm text-zinc-400">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.title}><a href={`/services/${s.slug}`} className="inline-flex min-h-11 items-center transition-colors hover:text-white">{s.title}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
          <div>© {new Date().getFullYear()} AEMTECH. All rights reserved.</div>
          <div>Crafted in Karachi · Serving clients worldwide</div>
        </div>
      </div>
    </footer>
  );
}
