import { lazy, Suspense, useEffect, useState } from "react";
import { Cursor, Floating, Loader, Nav, Progress } from "@/components/Chrome";
import { About, Contact, FAQSection, Footer, Founder, Hero, Marquee, Process, Services, Why, Work } from "@/components/Sections";
import { AboutPage, BlogArticlePage, BlogPage, CaseStudyPage, ContactPage, NotFound, PortfolioPage, ServicePage, ServicesPage } from "@/components/Pages";
import { allServices } from "@/serviceData";
import { allCaseStudies } from "@/caseStudyData";
import { blogArticles } from "@/blogData";

const Scene = lazy(() => import("@/three/Scene"));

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

function useSeo(path: string) {
  useEffect(() => {
    const seg = path.split("/").filter(Boolean);
    let title = "AEMTECH | Premium Creative & Marketing Agency in Karachi";
    let desc = "AEMTECH is a creative and marketing agency in Karachi for branding, graphic design, social media, digital campaigns, websites, SEO, and ecommerce.";
    if (path === "/about") { title = "About AEMTECH | Creative & Marketing Agency"; desc = "Meet AEMTECH, a Karachi-based creative and marketing agency helping ambitious brands build attention, trust and measurable growth."; }
    else if (path === "/services") { title = "Services | AEMTECH Creative & Marketing Agency"; }
    else if (path === "/portfolio") { title = "Creative & Marketing Portfolio | AEMTECH"; desc = "Explore branding, marketing, website and ecommerce work created by AEMTECH for Pakistani and international clients."; }
    else if (path === "/blog") { title = "Creative & Marketing Insights | AEMTECH"; }
    else if (path === "/contact") { title = "Start a Project | AEMTECH"; desc = "Contact AEMTECH for branding, design, social media, digital marketing, website or ecommerce projects."; }
    else if (seg[0] === "services") { const s = allServices.find((x) => x.slug === seg[1]); if (s) { title = `${s.title} | AEMTECH`; desc = s.short; } }
    else if (seg[0] === "case-studies") { const c = allCaseStudies.find((x) => x.slug === seg[1]); if (c) { title = `${c.name} Case Study | AEMTECH`; desc = c.tagline; } }
    else if (seg[0] === "blog") { const a = blogArticles.find((x) => x.slug === seg[1]); if (a) { title = `${a.title} | AEMTECH`; desc = a.excerpt; } }
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", desc);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", `https://aemtechofficial.com${path === "/" ? "/" : path}`);
  }, [path]);
}

export default function App() {
  const [ready, setReady] = useState(false);
  const path = usePath();
  useSeo(path);
  const home = path === "/";

  useEffect(() => {
    const t = setTimeout(() => setReady(true), home ? 2000 : 400);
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
      ) : page}
    </div>
  );
}
