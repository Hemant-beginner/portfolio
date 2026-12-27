import { useEffect, useRef, useState } from "react";
import { education } from "../data/profile";

type CertItem = {
  title: string;
  file?: string;
  type?: "image" | "pdf";
};

type JourneyRow = {
  period: string;
  title: string;
  org: string;
  summary: string;
  bullets: string[];
  certs?: CertItem[];
};

const ROWS: JourneyRow[] = [
  {
    period: "2026 – Present",
    title: "Gap Year · Self-Directed CS & Projects",
    org: "Sikar, Rajasthan · US CS Applicant",
    summary: education.now,
    bullets: [
      `SAT: ${education.results[2].value}`,
      `JEE Main: ${education.results[1].value}`,
      `Next: ${education.next}`
    ]
  },
  {
    period: "2026",
    title: "Hackathons & AI Workshops",
    org: "Coding Ninjas × Google · WeAreDevs · GUVI × HCL",
    summary:
      "Participated in rapid build hackathons and hands-on AI application workshops.",
    bullets: [
      "Night Shift Hackathon — WeAreDevs (recent)",
      "Vibe2Ship — India's Biggest Vibe Coding Hackathon, organized by Coding Ninjas in collaboration with Google for Developers",
      "GUVI × HCL Workshop — \"Design, Build & Launch with AI\" (01 July 2026)"
    ],
    certs: [
      {
        title: "GUVI × HCL — Design, Build & Launch with AI",
        file: "/certificates/guvi-hcl-ai-workshop.png",
        type: "image"
      },
      {
        title: "Vibe2Ship — Coding Ninjas × Google",
        file: "/certificates/vibe2ship-coding-ninjas.pdf",
        type: "pdf"
      }
    ]
  },
  {
    period: "Class of 2026",
    title: education.schools[0].name,
    org: education.schools[0].detail,
    summary:
      "Balanced Class 12 studies alongside basketball captaincy, training, and independent web work.",
    bullets: [`Class 12: ${education.results[0].value}`, ...education.leadership]
  },
  {
    period: "Classes 6–10",
    title: education.schools[1].name,
    org: education.schools[1].detail,
    summary:
      "First pulled toward computers through Scratch in Class 6; by Class 9 joined a team building a website for my city.",
    bullets: [
      "Learned HTML, CSS and JavaScript with a mentor around 2022",
      "Completed two internships and built client websites including Samrish & Meet India Journeys"
    ]
  }
];

export default function ExperienceSheet() {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const certDialogRef = useRef<HTMLDialogElement | null>(null);
  const [openIdx, setOpenIdx] = useState<number | null>(1);
  const [activeCert, setActiveCert] = useState<CertItem | null>(null);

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
  }, [openIdx]);

  useEffect(() => {
    const dlg = certDialogRef.current;
    if (!dlg) return;
    if (activeCert && !dlg.open) dlg.showModal();
    else if (!activeCert && dlg.open) dlg.close();
  }, [activeCert]);

  return (
    <section id="experience" className="stack-slot" aria-labelledby="experience-heading">
      <div ref={panelRef} className="stack-panel sheet">
        <div className="wrap">
          <div className="section-head" style={{ marginBottom: 16 }}>
            <div className="section-title-group">
              <span className="note" aria-hidden="true">
                My journey
              </span>
              <h2 id="experience-heading" className="section-h2">
                Experience<span>.</span>
              </h2>
            </div>
          </div>

          <div className="sheet-divider" aria-hidden="true" />

          <div className="exp-list">
            {ROWS.map((row, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={row.title} className="exp-row">
                  <button
                    type="button"
                    className="exp-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                  >
                    <span className="exp-date">{row.period}</span>
                    <div>
                      <div className="exp-title">{row.title}</div>
                      <div className="exp-org">{row.org}</div>
                    </div>
                    <span className="exp-chevron" aria-hidden="true">
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="exp-panel">
                      <p style={{ margin: 0 }}>{row.summary}</p>
                      <ul>
                        {row.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                      {row.certs && (
                        <div className="credentials">
                          {row.certs.map((cert) =>
                            cert.file ? (
                              <button
                                key={cert.title}
                                type="button"
                                className="cert-pill"
                                onClick={() => setActiveCert(cert)}
                              >
                                <span>↗</span>
                                <span>{cert.title}</span>
                              </button>
                            ) : (
                              <span key={cert.title} className="cert-pill" style={{ opacity: 0.78 }}>
                                <span>•</span>
                                <span>{cert.title}</span>
                              </span>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Light Certificate Viewer Modal */}
      <dialog
        ref={certDialogRef}
        className="certificate-viewer"
        onClose={() => setActiveCert(null)}
        onClick={(e) => {
          if (e.target === certDialogRef.current) setActiveCert(null);
        }}
      >
        {activeCert && (
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "14px 20px",
                borderBottom: "1px solid rgba(0,0,0,0.12)"
              }}
            >
              <strong style={{ fontFamily: "var(--font-space)", fontSize: 15 }}>
                {activeCert.title}
              </strong>
              <button
                type="button"
                className="cert-pill"
                onClick={() => setActiveCert(null)}
              >
                × Close
              </button>
            </div>
            <div style={{ padding: 20, display: "flex", justifyContent: "center", background: "#f5f4ef" }}>
              {activeCert.type === "image" ? (
                <img
                  src={activeCert.file}
                  alt={activeCert.title}
                  style={{ maxWidth: "100%", maxHeight: "72vh", borderRadius: 10 }}
                />
              ) : (
                <iframe
                  src={activeCert.file}
                  title={activeCert.title}
                  style={{ width: "100%", height: "72vh", border: 0, borderRadius: 10 }}
                />
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
