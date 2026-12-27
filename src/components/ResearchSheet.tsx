import { useEffect, useRef } from "react";
import { education } from "../data/profile";

export default function ResearchSheet() {
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const update = () => {
      el.style.setProperty("--panel-height", `${el.offsetHeight}px`);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section id="research" className="stack-slot" aria-labelledby="research-heading">
      <div ref={panelRef} className="stack-panel">
        <div className="wrap">
          <div className="section-head" style={{ marginBottom: 24 }}>
            <div className="section-title-group">
              <span className="note" aria-hidden="true">
                Academics &amp; Honors
              </span>
              <h2 id="research-heading" className="section-h2">
                Credentials<span>.</span>
              </h2>
            </div>
          </div>

          <div className="pub-list">
            {education.results.map((res) => (
              <div key={res.label} className="pub-row">
                <span className="meta" style={{ color: "var(--acid)" }}>
                  TEST SCORE
                </span>
                <div>
                  <div className="pub-title">{res.label}</div>
                  <div className="pub-sub">{res.value}</div>
                </div>
                <span className="meta">Verified</span>
              </div>
            ))}

            <div className="pub-row">
              <span className="meta" style={{ color: "var(--acid)" }}>
                LEADERSHIP
              </span>
              <div>
                <div className="pub-title">School &amp; Basketball Captaincy</div>
                <div className="pub-sub">{education.leadership.join(" · ")}</div>
              </div>
              <span className="meta">2024 – 2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
