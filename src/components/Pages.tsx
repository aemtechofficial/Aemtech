import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { allServices } from "@/serviceData";
import { allCaseStudies } from "@/caseStudyData";
import { blogArticles } from "@/blogData";
import { BRAND } from "@/data";
import { Reveal, SectionHead, Tilt } from "./ui";
import { Contact, Footer, Founder } from "./Sections";

const wrap = "relative mx-auto w-[min(1240px,calc(100%-32px))]";
const page = "relative pt-36 pb-24 sm:pt-40";

function Cta() {
  return (
    <Reveal className="mt-16">
      <div className="glass-dark flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-extrabold sm:text-3xl">Ready to build a brand <span className="gold-text">that moves?</span></h2>
          <p className="mt-2 text-sm text-zinc-400">Custom-quoted by scope. Free consultation, no obligation.</p>
        </div>
        <a href="/contact" className="btn-gold inline-flex shrink-0 items-center gap-2 rounded-full px-7 py-3.5 text-sm">Start a project <ArrowRight className="h-4 w-4" /></a>
      </div>
    </Reveal>
  );
}

export function ServicesPage() {
  return (
    <main className="relative z-10"><section className={page}><div className={wrap}>
      <SectionHead as="h1" eyebrow="Services" title="Twelve disciplines." accent="One studio." desc="Strategy, identity, content, campaigns, websites and ecommerce under one clear direction." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" style={{ perspective: 1400 }}>
        {allServices.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 3) * 80}>
            <a href={`/services/${s.slug}`} className="block h-full">
              <Tilt className="glass-dark group h-full rounded-2xl p-6 hover:border-gold/50">
                <div className="mb-5 flex items-center justify-between"><span className="text-2xl text-gold">{s.icon}</span><span className="text-xs font-semibold text-zinc-600">{String(i + 1).padStart(2, "0")}</span></div>
                <h2 className="text-lg font-semibold">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.short}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">Explore service <ArrowUpRight className="h-4 w-4" /></span>
              </Tilt>
            </a>
          </Reveal>
        ))}
      </div>
      <Cta />
    </div></section><Footer /></main>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const s = allServices.find((x) => x.slug === slug);
  if (!s) return <NotFound />;
  return (
    <main className="relative z-10"><section className={page}><div className={wrap}>
      <nav aria-label="Breadcrumb" className="text-xs font-semibold tracking-[0.25em] text-gold uppercase"><a href="/" className="hover:text-white">Home</a> / <a href="/services" className="hover:text-white">Services</a> / <span aria-current="page">{s.title}</span></nav>
      <h1 className="mt-5 max-w-4xl text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.05] font-extrabold">{s.title}</h1>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zinc-300">{s.hero}</p>
      <p className="mt-4 max-w-3xl leading-relaxed text-zinc-400">{s.desc}</p>
      <div className="mt-8 flex flex-wrap gap-3">{s.results.map((r) => <span key={r} className="rounded-full border border-gold/30 px-4 py-1.5 text-sm text-gold">{r}</span>)}</div>

      <h2 className="mt-16 text-3xl font-extrabold">What's <span className="gold-text">included</span></h2>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {s.features.map((f) => <div key={f} className="glass flex items-start gap-3 rounded-xl p-4 text-sm text-zinc-200"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{f}</div>)}
      </div>

      <h2 className="mt-16 text-3xl font-extrabold">How it <span className="gold-text">works</span></h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {s.howItWorks.map((h) => <Tilt key={h.step} className="glass-dark rounded-2xl p-6"><div className="gold-text text-3xl font-extrabold">{h.step}</div><h3 className="mt-3 font-semibold">{h.title}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{h.desc}</p></Tilt>)}
      </div>

      <h2 className="mt-16 text-3xl font-extrabold">Why <span className="gold-text">AEMTECH</span></h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {s.whyChoose.map((w) => <div key={w.title} className="glass-dark rounded-2xl p-6"><h3 className="font-semibold text-gold">{w.title}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{w.desc}</p></div>)}
      </div>

      {s.portfolio?.length > 0 && <>
        <h2 className="mt-16 text-3xl font-extrabold">Related <span className="gold-text">work</span></h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {s.portfolio.map((p) => <div key={p.name} className="glass rounded-2xl p-6"><div className="text-xs tracking-wider text-gold uppercase">{p.category}</div><h3 className="mt-2 text-xl font-bold">{p.name}</h3><p className="mt-2 text-sm text-zinc-400">{p.desc}</p></div>)}
        </div>
      </>}

      <div className="glass-dark mt-16 rounded-3xl p-8">
        <h2 className="text-2xl font-extrabold">Investment for {s.title}</h2>
        <p className="mt-2 text-zinc-400">Every project is custom-quoted based on scope, deliverables and timeline. Free consultation, custom proposal, no obligation.</p>
        <a href="/contact" className="btn-gold mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm">Get custom quote <ArrowRight className="h-4 w-4" /></a>
      </div>

      <h2 className="mt-16 text-3xl font-extrabold">Explore more <span className="gold-text">services</span></h2>
      <div className="mt-6 flex flex-wrap gap-2">{allServices.filter((x) => x.slug !== s.slug).slice(0, 6).map((x) => <a key={x.slug} href={`/services/${x.slug}`} className="rounded-full border border-white/15 px-4 py-2.5 text-sm text-zinc-200 transition-colors hover:border-gold hover:text-gold">{x.title}</a>)}</div>

      {s.faqs?.length > 0 && <>
        <h2 className="mt-16 text-3xl font-extrabold">Frequently asked <span className="gold-text">questions</span></h2>
        <div className="mt-6 space-y-3">{s.faqs.map((f) => <div key={f.q} className="glass-dark rounded-2xl p-6"><h3 className="font-semibold">{f.q}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.a}</p></div>)}</div>
      </>}
      <Cta />
    </div></section><Footer /></main>
  );
}

function caseImage(slug: string) {
  const c = allCaseStudies.find((x) => x.slug === slug);
  return c?.gallery?.[0]?.src;
}

export function PortfolioPage() {
  return (
    <main className="relative z-10"><section className={page}><div className={wrap}>
      <SectionHead as="h1" eyebrow="Portfolio" title="Work that speaks" accent="for itself." desc="Branding, marketing, website and ecommerce work for Pakistani and international clients." />
      <div className="grid gap-5 sm:grid-cols-2" style={{ perspective: 1400 }}>
        {allCaseStudies.map((c, i) => (
          <Reveal key={c.slug} delay={(i % 2) * 90}>
            <a href={`/case-studies/${c.slug}`} className="block h-full">
              <Tilt className="glass-dark group h-full overflow-hidden rounded-3xl hover:border-gold/50">
                {caseImage(c.slug) && <div className="aspect-[16/10] overflow-hidden"><img src={caseImage(c.slug)} alt={`${c.name} ${c.category} project by AEMTECH`} width={1600} height={1000} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>}
                <div className="p-6">
                  <div className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">{c.category}</div>
                  <h2 className="mt-2 text-2xl font-extrabold">{c.name}</h2>
                  <p className="mt-1 text-sm text-zinc-400 italic">{c.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">View case study <ArrowUpRight className="h-4 w-4" /></span>
                </div>
              </Tilt>
            </a>
          </Reveal>
        ))}
      </div>
      <Cta />
    </div></section><Footer /></main>
  );
}

export function CaseStudyPage({ slug }: { slug: string }) {
  const c = allCaseStudies.find((x) => x.slug === slug);
  if (!c) return <NotFound />;
  const next = allCaseStudies.find((x) => x.slug === c.nextProject);
  return (
    <main className="relative z-10"><section className={page}><div className={wrap}>
      <nav aria-label="Breadcrumb" className="text-xs font-semibold tracking-[0.25em] text-gold uppercase"><a href="/" className="hover:text-white">Home</a> / <a href="/portfolio" className="hover:text-white">Portfolio</a> / <span aria-current="page">{c.name}</span></nav>
      <p className="mt-3 text-xs font-semibold tracking-[0.25em] text-zinc-400 uppercase">{c.category} · {c.industry} · {c.year}</p>
      <h1 className="mt-5 max-w-4xl text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.05] font-extrabold">{c.name}</h1>
      <p className="mt-4 max-w-3xl text-lg text-zinc-300 italic">{c.tagline}</p>
      <div className="mt-6 flex flex-wrap gap-2">{c.services.map((s) => <span key={s} className="rounded-full border border-gold/30 px-3 py-1 text-xs text-gold">{s}</span>)}</div>
      {caseImage(c.slug) && <img src={caseImage(c.slug)} alt={`${c.name} ${c.category} case study visual by AEMTECH`} width={1600} height={900} fetchPriority="high" decoding="async" className="mt-10 aspect-[16/9] w-full rounded-3xl border border-gold/20 object-cover" />}
      <div className="mt-12 grid gap-10 lg:grid-cols-3">
        {[["Overview", c.overview], ["The challenge", c.challenge], ["The solution", c.solution]].map(([t, d]) => (
          <div key={t}><h2 className="text-2xl font-extrabold">{t}</h2><p className="mt-3 text-sm leading-relaxed text-zinc-400">{d}</p></div>
        ))}
      </div>
      {c.results?.length > 0 && <div className="glass-dark mt-12 grid grid-cols-2 gap-6 rounded-3xl p-8 lg:grid-cols-4">
        {c.results.map((r) => <div key={r.label} className="text-center"><div className="gold-text text-3xl font-extrabold sm:text-4xl">{r.value}</div><div className="mt-2 text-xs text-zinc-400">{r.label}</div></div>)}
      </div>}
      {c.features?.length > 0 && <>
        <h2 className="mt-16 text-3xl font-extrabold">What we <span className="gold-text">delivered</span></h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{c.features.map((f) => <div key={f} className="glass flex items-start gap-3 rounded-xl p-4 text-sm text-zinc-200"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{f}</div>)}</div>
      </>}
      {c.process?.length > 0 && <>
        <h2 className="mt-16 text-3xl font-extrabold">The <span className="gold-text">process</span></h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{c.process.map((p) => <div key={p.step} className="glass-dark rounded-2xl p-6"><div className="gold-text text-2xl font-extrabold">{p.step}</div><h3 className="mt-2 font-semibold">{p.title}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.desc}</p></div>)}</div>
      </>}
      {c.gallery && c.gallery.length > 1 && <>
        <h2 className="mt-16 text-3xl font-extrabold">Project <span className="gold-text">gallery</span></h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {c.gallery.slice(1).map((g) => <figure key={g.src} className="glass-dark overflow-hidden rounded-2xl"><img src={g.src} alt={g.caption ? `${c.name}: ${g.caption}` : `${c.name} project gallery image`} width={1600} height={1000} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />{g.caption && <figcaption className="p-4 text-sm text-zinc-400">{g.caption}</figcaption>}</figure>)}
        </div>
      </>}
      {c.testimonial && <blockquote className="glass-dark mt-16 rounded-3xl p-8"><p className="text-lg leading-relaxed">“{c.testimonial.text}”</p><footer className="mt-4 text-sm text-gold">{c.testimonial.name} · {c.testimonial.role}</footer></blockquote>}
      <div className="mt-12 flex flex-wrap gap-4">
        {c.liveUrl && <a href={c.liveUrl} target="_blank" rel="noreferrer" className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm">Visit live site <ArrowUpRight className="h-4 w-4" /></a>}
        {next && <a href={`/case-studies/${next.slug}`} className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm">Next: {next.name} <ArrowRight className="h-4 w-4" /></a>}
      </div>
      <Cta />
    </div></section><Footer /></main>
  );
}

export function AboutPage() {
  return (
    <main className="relative z-10"><section className={page}><div className={wrap}>
      <SectionHead as="h1" eyebrow="About AEMTECH" title="Karachi roots." accent="Global standards." desc="AEMTECH is a digital ecosystem: AEMTECH Institute teaching digital business and AI skills, and AEMTECH Digital Agency building Shopify stores, performance marketing, branding, CRO and AI-powered creative for ambitious brands." />
      <div className="grid gap-4 md:grid-cols-2">
        <Tilt className="glass-dark rounded-3xl p-8"><h2 className="text-2xl font-extrabold">AEMTECH <span className="gold-text">Institute</span></h2><p className="mt-3 leading-relaxed text-zinc-400">Digital Business &amp; AI Master Program. Learn, build, market, earn. Practical skills taught the way real client work demands.</p></Tilt>
        <Tilt className="glass-dark rounded-3xl p-8"><h2 className="text-2xl font-extrabold">AEMTECH <span className="gold-text">Digital Agency</span></h2><p className="mt-3 leading-relaxed text-zinc-400">Premium custom Shopify stores without expensive paid themes, performance marketing, branding and creative systems built to sell.</p></Tilt>
      </div>
    </div></section>
    <Founder />
    <section className="relative pb-24"><div className={wrap}><Cta /></div></section>
    <Footer /></main>
  );
}

export function BlogPage() {
  return (
    <main className="relative z-10"><section className={page}><div className={wrap}>
      <SectionHead as="h1" eyebrow="Blog" title="Creative & marketing" accent="insights." desc="Honest, practical thinking on branding, websites and growth for Pakistani and international businesses." />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {blogArticles.map((a) => (
          <a key={a.slug} href={`/blog/${a.slug}`} className="block h-full">
            <Tilt className="glass-dark group h-full rounded-3xl p-7 hover:border-gold/50">
              <div className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">{a.category} · {a.readTime}</div>
              <h2 className="mt-3 text-xl leading-snug font-bold">{a.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{a.excerpt}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">Read article <ArrowUpRight className="h-4 w-4" /></span>
            </Tilt>
          </a>
        ))}
      </div>
      <Cta />
    </div></section><Footer /></main>
  );
}

export function BlogArticlePage({ slug }: { slug: string }) {
  const a = blogArticles.find((x) => x.slug === slug);
  if (!a) return <NotFound />;
  return (
    <main className="relative z-10"><article className={page}><div className="relative mx-auto w-[min(820px,calc(100%-32px))]">
      <nav aria-label="Breadcrumb" className="text-xs font-semibold tracking-[0.25em] text-gold uppercase"><a href="/" className="hover:text-white">Home</a> / <a href="/blog" className="hover:text-white">Blog</a> / <span aria-current="page">{a.category}</span></nav>
      <p className="mt-3 text-xs font-semibold tracking-[0.25em] text-zinc-400 uppercase">{a.category} · {a.readTime} · <time dateTime={a.date}>{a.date}</time></p>
      <h1 className="mt-5 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.1] font-extrabold">{a.title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-zinc-300">{a.excerpt}</p>
      <div className="mt-10 space-y-6">
        {a.content.map((b, i) => (
          <div key={i}>
            {b.h && <h2 className="text-2xl font-extrabold">{b.h}</h2>}
            {b.p && <p className="leading-relaxed text-zinc-300">{b.p}</p>}
            {b.list && <ul className="space-y-3">{b.list.map((li) => <li key={li} className="glass flex items-start gap-3 rounded-xl p-4 text-sm leading-relaxed text-zinc-200"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{li}</li>)}</ul>}
            {b.quote && <blockquote className="glass-dark rounded-2xl border-l-4 border-l-gold p-6 text-lg italic">“{b.quote}”</blockquote>}
          </div>
        ))}
      </div>
      <h2 className="mt-16 text-3xl font-extrabold">More <span className="gold-text">insights</span></h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">{blogArticles.filter((x) => x.slug !== a.slug).map((x) => <a key={x.slug} href={`/blog/${x.slug}`} className="glass-dark block rounded-2xl p-6 transition-colors hover:border-gold/50"><div className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">{x.category} · {x.readTime}</div><div className="mt-2 font-bold">{x.title}</div></a>)}</div>
      <Cta />
    </div></article><Footer /></main>
  );
}

export function ContactPage() {
  return (
    <main className="relative z-10">
      <section className="relative pt-36 sm:pt-40"><div className={wrap}>
        <SectionHead as="h1" center eyebrow="Contact" title="Start a" accent="project." desc={`Based in ${BRAND.location}, serving clients worldwide. WhatsApp ${BRAND.phone} or email ${BRAND.email}.`} />
      </div></section>
      <Contact />
      <Footer />
    </main>
  );
}

export function NotFound() {
  return (
    <main className="relative z-10"><section className={page}><div className={wrap}>
      <SectionHead as="h1" eyebrow="404" title="This page" accent="flew away." desc="The page you are looking for does not exist. Head back home or start a project." />
      <a href="/" className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm">Back home <ArrowRight className="h-4 w-4" /></a>
    </div></section><Footer /></main>
  );
}
