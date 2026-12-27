import { Link, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import { getProject } from "../data/projects";
import { usePageMeta } from "../lib/usePageMeta";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { slug = "" } = useParams();
  const project = getProject(slug);

  usePageMeta(
    project ? `${project.name} - Hemant` : "Project not found - Hemant",
    project ? project.oneLiner : "This project page does not exist."
  );

  if (!project) {
    return <NotFound />;
  }

  return (
    <article className="prose project-detail">
      <Link to="/projects" className="project-detail__back">
        ← All projects
      </Link>
      <p className="eyebrow">Project</p>
      <h1>{project.name}</h1>
      <div className="project-detail__meta">
        <StatusBadge status={project.status} tone={project.tone} />
        <span>Source code is not public.</span>
        {project.url ? (
          <a href={project.url} target="_blank" rel="noopener noreferrer">
            {project.url}
          </a>
        ) : (
          <span>Link: pending</span>
        )}
      </div>
      <p className="lede">{project.oneLiner}</p>
    </article>
  );
}
