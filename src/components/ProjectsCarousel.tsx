import { useEffect, useRef, useState } from "react";
import { contact } from "../data/profile";
import { projects, type Project } from "../data/projects";

export default function ProjectsCarousel({
  externalSlug,
  onClearExternal
}: {
  externalSlug?: string | null;
  onClearExternal?: () => void;
}) {
  const [active, setActive] = useState(0);
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const dragX = useRef<number | null>(null);

  useEffect(() => {
    if (!externalSlug) return;
    const idx = projects.findIndex((p) => p.slug === externalSlug);
    if (idx >= 0) {
      setActive(idx);
      setModalProject(projects[idx]);
    }
    onClearExternal?.();
  }, [externalSlug, onClearExternal]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (modalProject && !dlg.open) {
      dlg.showModal();
    } else if (!modalProject && dlg.open) {
      dlg.close();
    }
  }, [modalProject]);

  const step = (dir: number) => {
    setActive((prev) => (prev + dir + projects.length) % projects.length);
  };

  const modalIndex = modalProject ? projects.findIndex((p) => p.slug === modalProject.slug) : -1;

  const stepModal = (dir: number) => {
    if (modalIndex < 0) return;
    const next = (modalIndex + dir + projects.length) % projects.length;
    setActive(next);
    setModalProject(projects[next]);
  };

  return (
    <section id="projects" className="projects-band" aria-labelledby="projects-heading">
      <div className="wrap">
        <div className="section-head">
          <div className="section-title-group">
            <span className="note" aria-hidden="true">
              Selected
            </span>
            <h2 id="projects-heading" className="section-h2">
              Projects<span>.</span>
            </h2>
          </div>

          <a
            href={contact.rows[1].href}
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            GitHub profile <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      {/* 3D Curved Coverflow Gallery */}
      <div className="gallery">
        {/* Dynamic SVG clipPaths for curved side cards */}
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <defs>
            {projects.map((project, index) => {
              let u = index - active;
              if (u > projects.length / 2) u -= projects.length;
              if (u < -projects.length / 2) u += projects.length;
              const bend = Math.min(Math.abs(u), 1);
              const t = (0.13 * bend).toFixed(4);
              const inv = (1 - 0.13 * bend).toFixed(4);
              const d = `M.035 0 Q.5 ${t} .965 0 Q1 0 1 .04 V.96 Q1 1 .965 1 Q.5 ${inv} .035 1 Q0 1 0 .96 V.04 Q0 0 .035 0Z`;
              return (
                <clipPath key={project.slug} id={`curve-${project.slug}`} clipPathUnits="objectBoundingBox">
                  <path d={d} />
                </clipPath>
              );
            })}
          </defs>
        </svg>

        <div
          className="project-track"
          onPointerDown={(e) => {
            dragX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (dragX.current === null) return;
            const dx = e.clientX - dragX.current;
            dragX.current = null;
            if (Math.abs(dx) > 42) {
              step(dx < 0 ? 1 : -1);
            }
          }}
        >
          {projects.map((project, index) => {
            let u = index - active;
            if (u > projects.length / 2) u -= projects.length;
            if (u < -projects.length / 2) u += projects.length;

            const abs = Math.abs(u);
            const t = Math.min(1, abs);
            const isActive = u === 0;
            const tx = 100 * (u * (1 - 0.16 * t * t));
            const ry = -Math.sign(u) * 39 * t;
            const sc = 1 - 0.16 * t;
            const opacity = abs > 2 ? 0 : abs > 1.55 ? 0.35 : 1;
            const zIndex = Math.round(20 - 5 * abs);

            return (
              <div
                key={project.slug}
                className="page-position"
                style={{
                  transform: `translateX(${tx}%) perspective(var(--depth)) rotateY(${ry}deg) scale(${sc})`,
                  opacity,
                  zIndex,
                  pointerEvents: abs > 2 ? "none" : "auto",
                  ["--bend" as string]: t,
                  ["--phase" as string]: `${index * -0.9}s`
                }}
              >
                <div
                  className="card"
                  role="button"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => {
                    if (isActive) setModalProject(project);
                    else setActive(index);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      if (isActive) setModalProject(project);
                      else setActive(index);
                    }
                  }}
                >
                  <div className="floating-page">
                    <div
                      className="page-outline"
                      style={{ clipPath: `url(#curve-${project.slug})` }}
                    >
                      <div className="project-page">
                        <div className="page-label">
                          <span className={`project-badge ${project.tone}`}>
                            {project.status}
                          </span>
                        </div>

                        <button
                          type="button"
                          className="enter-button"
                          aria-label={`Open ${project.name}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setModalProject(project);
                          }}
                        >
                          ↗
                        </button>

                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.name}
                            style={{
                              position: "absolute",
                              inset: 0,
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              opacity: 0.72,
                              zIndex: 0
                            }}
                          />
                        ) : (
                          <div className="project-bg-mock" aria-hidden="true">
                            <div className="meta" style={{ color: "var(--acid)", fontSize: 11 }}>
                              0{index + 1} / 0{projects.length} · {project.status}
                            </div>
                            <div className="mock-lines">
                              <div className="mock-line accent" />
                              <div className="mock-line" style={{ width: "86%" }} />
                              <div className="mock-line" style={{ width: "58%" }} />
                            </div>
                          </div>
                        )}

                        <div className="project-caption">
                          <h3>{project.name}</h3>
                          <p>{project.oneLiner}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Carousel Controls */}
      <div className="wrap">
        <div className="coverflow-controls">
          <span className="meta">↔ Drag to explore</span>

          <div className="coverflow-dots" role="tablist" aria-label="Project slides">
            {projects.map((p, idx) => (
              <button
                key={p.slug}
                type="button"
                className={`coverflow-dot${idx === active ? " active" : ""}`}
                aria-label={`Go to ${p.name}`}
                aria-selected={idx === active}
                onClick={() => setActive(idx)}
              />
            ))}
          </div>

          <div className="coverflow-nav">
            <span className="meta" style={{ marginRight: 6 }}>
              0{active + 1} / 0{projects.length}
            </span>
            <button
              type="button"
              className="circle-btn"
              aria-label="Previous project"
              onClick={() => step(-1)}
            >
              ←
            </button>
            <button
              type="button"
              className="circle-btn"
              aria-label="Next project"
              onClick={() => step(1)}
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      <dialog
        ref={dialogRef}
        className="project-world"
        onClose={() => setModalProject(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setModalProject(null);
        }}
      >
        {modalProject && (
          <>
            <div className="modal-bar">
              <button
                type="button"
                className="btn-outline"
                style={{ height: 36, padding: "0 14px", fontSize: 13 }}
                onClick={() => setModalProject(null)}
              >
                × Close
              </button>
              <span className="meta">
                0{modalIndex + 1} / 0{projects.length}
              </span>
              <div className="coverflow-nav">
                <button
                  type="button"
                  className="circle-btn"
                  style={{ width: 36, height: 36 }}
                  aria-label="Previous project"
                  onClick={() => stepModal(-1)}
                >
                  ←
                </button>
                <button
                  type="button"
                  className="circle-btn"
                  style={{ width: 36, height: 36 }}
                  aria-label="Next project"
                  onClick={() => stepModal(1)}
                >
                  →
                </button>
              </div>
            </div>

            <div className="inside-project">
              <div className="modal-visual-box" style={{ position: "relative", overflow: "hidden" }}>
                {modalProject.image && (
                  <img
                    src={modalProject.image}
                    alt={modalProject.name}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      opacity: 0.28,
                      zIndex: 0
                    }}
                  />
                )}
                <div style={{ position: "relative", zIndex: 1 }}>
                  <span className={`project-badge ${modalProject.tone}`}>{modalProject.status}</span>
                </div>
                <div style={{ marginBlock: 28, position: "relative", zIndex: 1 }}>
                  <div className="meta" style={{ color: "var(--acid)", marginBottom: 8 }}>
                    Public Landing Page
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(24px, 3vw, 36px)",
                      fontWeight: 800,
                      letterSpacing: "-0.02em"
                    }}
                  >
                    {modalProject.name}
                  </div>
                </div>
                <div className="mock-lines" style={{ position: "relative", zIndex: 1 }}>
                  <div className="mock-line accent" />
                  <div className="mock-line" style={{ width: "80%" }} />
                </div>
              </div>

              <div className="modal-copy">
                <span className="meta">{modalProject.status}</span>
                <h3>{modalProject.name}</h3>
                <p>{modalProject.oneLiner}</p>
                <p style={{ fontSize: 13.5, color: "var(--muted)" }}>
                  Only public landing pages are linked here. Source code is kept private.
                </p>

                <div style={{ marginTop: 26, display: "flex", gap: 12, flexWrap: "wrap" }}>
                  {modalProject.url ? (
                    <a
                      href={modalProject.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-lime"
                    >
                      Visit landing page <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <span className="btn-outline" style={{ opacity: 0.7, cursor: "default" }}>
                      Link: pending
                    </span>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
