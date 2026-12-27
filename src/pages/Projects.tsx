import { Link } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import { projects } from "../data/projects";
import { usePageMeta } from "../lib/usePageMeta";

export default function Projects() {
  usePageMeta(
    "Projects - Hemant",
    "Hemant's projects across web, Android, Windows and local-first AI tooling, each labelled with its honest status."
  );

  return (
    <article>
      <p className="eyebrow">Projects</p>
      <h1>Work, in different stages</h1>

      <div className="grid section">
        {projects.map((project) => (
          <article key={project.slug} className="card">
            <StatusBadge status={project.status} tone={project.tone} />
            <h2 style={{ fontSize: "1.3rem", margin: "0.4rem 0" }}>
              <Link to={`/projects/${project.slug}`} className="card__title">
                {project.name}
              </Link>
            </h2>
            <p>{project.oneLiner}</p>
            {project.url && (
              <p className="card__links">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.url.replace("https://", "")} in a new tab`}
                >
                  {project.url.replace("https://", "")}
                </a>
              </p>
            )}
          </article>
        ))}
      </div>
    </article>
  );
}
