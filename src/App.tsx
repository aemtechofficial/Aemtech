import { lazy, Suspense, useEffect, useState } from "react";
import { Cursor, Floating, Loader, Nav, Progress } from "@/components/Chrome";
import { About, Contact, FAQSection, Footer, Founder, Hero, Marquee, Process, Services, Why, Work } from "@/components/Sections";

const Scene = lazy(() => import("@/three/Scene"));
// Inner pages (and their service/case/blog data) load on demand, not on the homepage.
const AboutPage = lazy(() => import("@/components/Pages").then((m) => ({ default: m.AboutPage })));
const BlogArticlePage = lazy(() => import("@/components/Pages").then((m) => ({ default: m.BlogArticlePage })));
const BlogPage = lazy(() => import("@/components/Pages").then((m) => ({ default: m.BlogPage })));
const CaseStudyPage = lazy(() => import("@/components/Pages").then((m) => ({ default: m.CaseStudyPage })));
const ContactPage = lazy(() => import("@/components/Pages").then((m) => ({ default: m.ContactPage })));
const NotFound = lazy(() => import("@/components/Pages").then((m) => ({ default: m.NotFound })));
const PortfolioPage = lazy(() => import("@/components/Pages").then((m) => ({ default: m.PortfolioPage })));
const ServicePage = lazy(() => import("@/components/Pages").then((m) => ({ default: m.ServicePage })));
const ServicesPage = lazy(() => import("@/components/Pages").then((m) => ({ default: m.ServicesPage })));

const SITE = "https://aemtechofficial.com";
const OG_DEFAULT = `${SITE}/images/og-image.png`;

function usePath() {
  const [path, setPath] = useState(() => window.location.pathname.replace(/\/+$/, "") || "/");
  useEffect(() => {
    const on = () => setPath(window.location.pathname.replace(/\/+$/, "") || "/");
    window.addEventListener("popstate", on);
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//") || a.target === "_blank") return;
      if (href === "/fawaz-faisal") return; // static premium page
      e.preventDefault();
      if (window.location.pathname !== href) window.history.pushState({}, "", href);
      on();
      window.scrollTo({ top: 0 });
    };
    document.addEventListener("click", click);
    return () => { window.removeEventListener("popstate", on); document.removeEventListener("click", click); };
  }, []);
  return path;
}

function setMeta(selector: string, attr: string, value: string) {
  document.querySelector(selector)?.setAttribute(attr, value);
}

function useSeo(path: string) {
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const seg = path.split("/").filter(Boolean);
      let title = "AEMTECH | Premium Creative & Marketing Agency in Karachi";
      let desc = "AEMTECH is a creative and marketing agency in Karachi for branding, graphic design, social media, digital campaigns, websites, SEO, and ecommerce.";
      let ogImage = OG_DEFAULT;
      let ogType = "website";
      let robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
      let schema: object | null = null;
      const crumbs = (items: [string, string][]) => ({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${url}` })),
      });

      if (path === "/about") { title = "About AEMTECH | Creative & Marketing Agency in Karachi"; desc = "Meet AEMTECH, a Karachi-based creative and marketing agency and institute helping ambitious brands build attention, trust and measurable growth."; schema = crumbs([["Home", "/"], ["About", "/about"]]); }
      else if (path === "/services") { title = "Services | AEMTECH Creative & Marketing Agency"; desc = "Branding, logo design, social media, digital marketing, Shopify, websites, SEO and speed optimization by AEMTECH in Karachi."; schema = crumbs([["Home", "/"], ["Services", "/services"]]); }
      else if (path === "/portfolio") { title = "Creative & Marketing Portfolio | AEMTECH"; desc = "Explore branding, marketing, website and ecommerce work created by AEMTECH for Pakistani and international clients."; schema = crumbs([["Home", "/"], ["Portfolio", "/portfolio"]]); }
      else if (path === "/blog") { title = "Creative & Marketing Insights | AEMTECH Blog"; desc = "Practical insights on branding, logo design, websites and growth for Pakistani and international businesses, from AEMTECH Karachi."; schema = crumbs([["Home", "/"], ["Blog", "/blog"]]); }
      else if (path === "/contact") { title = "Start a Project | Contact AEMTECH Karachi"; desc = "Contact AEMTECH in Karachi for branding, design, social media, digital marketing, website or ecommerce projects. Average reply within 12 hours."; schema = crumbs([["Home", "/"], ["Contact", "/contact"]]); }
      else if (seg[0] === "services" && seg[1]) {
        const { allServices } = await import("@/serviceData");
        const s = allServices.find((x) => x.slug === seg[1]);
        if (s) {
          title = `${s.title} in Karachi | AEMTECH`;
          desc = s.short;
          schema = {
            "@context": "https://schema.org",
            "@graph": [
              { "@type": "Service", name: s.title, description: s.short, url: `${SITE}${path}`, provider: { "@id": `${SITE}/#organization` }, areaServed: ["PK", "Worldwide"] },
              crumbs([["Home", "/"], ["Services", "/services"], [s.title, path]]),
            ],
          };
        } else { title = "Page Not Found | AEMTECH"; desc = "This page does not exist."; robots = "noindex, follow"; }
      }
      else if (seg[0] === "case-studies" && seg[1]) {
        const { allCaseStudies } = await import("@/caseStudyData");
        const c = allCaseStudies.find((x) => x.slug === seg[1]);
        if (c) {
          title = `${c.name} Case Study | AEMTECH Portfolio`;
          desc = `${c.name}: ${c.tagline}`;
          if (c.gallery?.[0]?.src) ogImage = `${SITE}${c.gallery[0].src}`;
          schema = crumbs([["Home", "/"], ["Portfolio", "/portfolio"], [c.name, path]]);
        } else { title = "Page Not Found | AEMTECH"; desc = "This page does not exist."; robots = "noindex, follow"; }
      }
      else if (seg[0] === "blog" && seg[1]) {
        const { blogArticles } = await import("@/blogData");
        const a = blogArticles.find((x) => x.slug === seg[1]);
        if (a) {
          title = `${a.title} | AEMTECH`;
          desc = a.excerpt;
          ogType = "article";
          schema = {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Article", headline: a.title, description: a.excerpt, url: `${SITE}${path}`,
                datePublished: a.date, dateModified: a.date, image: OG_DEFAULT,
                author: { "@id": `${SITE}/fawaz-faisal#person` },
                publisher: { "@id": `${SITE}/#organization` },
                mainEntityOfPage: `${SITE}${path}`,
              },
              crumbs([["Home", "/"], ["Blog", "/blog"], [a.title, path]]),
            ],
          };
        } else { title = "Page Not Found | AEMTECH"; desc = "This page does not exist."; robots = "noindex, follow"; }
      }
      else if (path !== "/") { title = "Page Not Found | AEMTECH"; desc = "This page does not exist. Head back home or start a project with AEMTECH."; robots = "noindex, follow"; }

      if (cancelled) return;
      if (desc.length > 165) desc = `${desc.slice(0, 162).trimEnd()}…`;
      const url = `${SITE}${path === "/" ? "/" : path}`;
      document.title = title;
      setMeta('meta[name="description"]', "content", desc);
      setMeta('meta[name="robots"]', "content", robots);
      setMeta('link[rel="canonical"]', "href", url);
      setMeta('meta[property="og:title"]', "content", title);
      setMeta('meta[property="og:description"]', "content", desc);
      setMeta('meta[property="og:url"]', "content", url);
      setMeta('meta[property="og:type"]', "content", ogType);
      setMeta('meta[property="og:image"]', "content", ogImage);
      setMeta('meta[name="twitter:title"]', "content", title);
      setMeta('meta[name="twitter:description"]', "content", desc);
      setMeta('meta[name="twitter:image"]', "content", ogImage);
      document.getElementById("route-schema")?.remove();
      if (schema) {
        const el = document.createElement("script");
        el.id = "route-schema";
        el.type = "application/ld+json";
        el.textContent = JSON.stringify(schema);
        document.head.appendChild(el);
      }
    })();
    return () => { cancelled = true; };
  }, [path]);
}

export default function App() {
  const [ready, setReady] = useState(false);
  const path = usePath();
  useSeo(path);
  const home = path === "/";

  useEffect(() => {
    const t = setTimeout(() => setReady(true), home ? 600 : 200);
    return () => clearTimeout(t);
  }, [home]);

  useEffect(() => {
    document.body.style.overflow = ready ? "" : "hidden";
  }, [ready]);

  const seg = path.split("/").filter(Boolean);
  let page: React.ReactNode = null;
  if (!home) {
    if (path === "/about") page = <AboutPage />;
    else if (path === "/services") page = <ServicesPage />;
    else if (seg[0] === "services" && seg[1]) page = <ServicePage slug={seg[1]} />;
    else if (path === "/portfolio") page = <PortfolioPage />;
    else if (seg[0] === "case-studies" && seg[1]) page = <CaseStudyPage slug={seg[1]} />;
    else if (path === "/blog") page = <BlogPage />;
    else if (seg[0] === "blog" && seg[1]) page = <BlogArticlePage slug={seg[1]} />;
    else if (path === "/contact") page = <ContactPage />;
    else page = <NotFound />;
  }

  return (
    <div className="relative bg-ink text-white">
      {home ? (
        <Suspense fallback={null}><Scene /></Suspense>
      ) : (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,197,66,0.14),transparent_45%),radial-gradient(ellipse_at_bottom_left,rgba(245,197,66,0.08),transparent_40%)]" />
      )}
      <Cursor />
      <Progress />
      <Nav />
      <Floating />
      <Loader done={ready} />
      {home ? (
        <main className="relative z-10">
          <div data-stage id="top"><Hero /><Marquee /><About /></div>
          <div data-stage><Services /></div>
          <div data-stage><Work /></div>
          <div data-stage><Process /></div>
          <div data-stage id="why"><Why /><Founder /><FAQSection /></div>
          <div data-stage id="contact"><Contact /><Footer /></div>
        </main>
      ) : (
        <Suspense fallback={<main className="relative z-10 min-h-screen" aria-label="Loading page" />}>{page}</Suspense>
      )}
    </div>
  );
}
