import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import AboutJourney from "../components/AboutJourney";
import ContactFooter from "../components/ContactFooter";
import ExperienceSheet from "../components/ExperienceSheet";
import GlobalBackground from "../components/GlobalBackground";
import GlobalCursorRing from "../components/GlobalCursorRing";
import HeroSection from "../components/HeroSection";
import ProjectsCarousel from "../components/ProjectsCarousel";
import ResearchSheet from "../components/ResearchSheet";
import ServicesShowcase from "../components/ServicesShowcase";
import { usePageMeta } from "../lib/usePageMeta";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "services", label: "What I Build" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Credentials" }
] as const;

export default function Home({ initialSection }: { initialSection?: string }) {
  const { slug } = useParams();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [externalSlug, setExternalSlug] = useState<string | null>(slug ?? null);

  usePageMeta(
    "Hemant — Computer Science Applicant & Builder",
    "Computer Science applicant from Sikar, Rajasthan. Builder, basketball player and student — still becoming."
  );

  useEffect(() => {
    if (slug) {
      setExternalSlug(slug);
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    } else if (initialSection) {
      document.getElementById(initialSection)?.scrollIntoView({ behavior: "smooth" });
    }
  }, [initialSection, slug]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, y / max)));

      const ids = ["home", "projects", "about", "services", "experience", "research", "contact"];
      let current = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.35) {
          current = id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="page-shell">
      <GlobalBackground />
      <GlobalCursorRing />
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className={`topbar${scrolled ? " filled" : ""}`}>
        <div className="topbar-inner">
          <a href="#home" className="brand-mark" aria-label="Hemant, back to top">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path d="M10 8H17V20H31V8H38V40H31V26.5H17V40H10V8Z" fill="#FFFFFF" />
              <polygon points="20.5,20 27.5,20 24,26.5" fill="#C4FF32" />
            </svg>
          </a>

          <nav className={`top-nav${menuOpen ? " opened" : ""}`} aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeId === item.id ? "active" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Link to="/story" className="story-pill" onClick={() => setMenuOpen(false)}>
              3D Story (in progress) <span aria-hidden="true">→</span>
            </Link>
          </nav>

          <div className="header-actions">
            <a href="#contact" className="talk-btn">
              Let&apos;s talk <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <div
          className="progress-bar"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
      </header>

      <main id="main" tabIndex={-1}>
        <HeroSection />
        <ProjectsCarousel
          externalSlug={externalSlug}
          onClearExternal={() => setExternalSlug(null)}
        />
        <AboutJourney />
        <ServicesShowcase
          onOpenProject={(projectSlug) => {
            setExternalSlug(projectSlug);
            document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
          }}
        />
        <ExperienceSheet />
        <ResearchSheet />
      </main>

      <ContactFooter />
    </div>
  );
}
