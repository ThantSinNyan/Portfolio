import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { Tags } from "@/components/ui/elements";
import { ProjectVisual } from "./project-visual";

export function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <article
      className={`project-card accent-${project.accent} ${featured ? "featured-project" : ""}`}
    >
      <Link
        href={`/projects/${project.slug}/`}
        className="project-image-link"
        aria-label={`Explore ${project.name} case study`}
      >
        <ProjectVisual slug={project.slug} />
      </Link>
      <div className="project-card-content">
        <div className="project-meta">
          <span>{project.category}</span>
          <span className="project-number">/{project.number}</span>
        </div>
        <div className="project-title-row">
          <h3>
            <Link href={`/projects/${project.slug}/`}>{project.name}</Link>
          </h3>
          {featured && <span className="featured-badge">FEATURED</span>}
        </div>
        <p className="project-summary">{project.summary}</p>
        <p className="project-description">{project.description}</p>
        <Tags items={project.tags} />
        <div className="project-card-footer">
          <Link href={`/projects/${project.slug}/`} className="text-link">
            Explore project <ArrowRight size={17} aria-hidden="true" />
          </Link>
          {featured ? (
            <a
              href={project.links[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link muted-link"
            >
              Live demo <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <span className="project-context">{project.context}</span>
          )}
        </div>
      </div>
    </article>
  );
}
