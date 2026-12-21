import { useEffect } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { portfolio } from "@/lib/portfolio-data";
import { usePageMetadata } from "@/lib/seo";
import { HomePage } from "@/src/pages/home-page";
import { NotePage } from "@/src/pages/note-page";
import { ProjectsPage } from "@/src/pages/projects-page";

function RouteScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const frame = window.requestAnimationFrame(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

function NotFoundView() {
  usePageMetadata({
    title: `Page not found | ${portfolio.meta.name}`,
    description: "The requested page could not be found.",
    pathname: "/",
    robots: "noindex, nofollow",
  });

  return (
    <main id="main-content" className="page-content">
      <section className="intro-section page-heading">
        <h1>Page not found.</h1>
        <div className="bio-copy">
          <p>The page you’re looking for doesn’t exist or may have moved.</p>
          <p><Link to="/">Back to the home page</Link></p>
        </div>
      </section>
    </main>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <RouteScrollManager />
      <div className="site-shell">
        <SiteHeader />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/notes/:slug" element={<NotePage />} />
          <Route path="*" element={<NotFoundView />} />
        </Routes>
        <SiteFooter />
      </div>
    </BrowserRouter>
  );
}

export default App;
