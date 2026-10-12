import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, CornerDownRight } from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import { ExternalLink, Tags } from "@/components/ui/elements";
import { ProjectVisual } from "@/components/projects/project-visual";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}/` },
    openGraph: {
      type: "article",
      title: `${project.name} | ${profile.name}`,
      description: project.description,
      url: `/projects/${project.slug}/`,
      images: [{ url: "/images/og-portfolio.png", width: 1200, height: 630 }],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const nextProject =
    projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className={`case-study accent-${project.accent}`}
    >
      <div className="container">
        <Link href="/#projects" className="case-back text-link">
          <ArrowLeft size={17} aria-hidden="true" />
          All projects
        </Link>
        <header className="case-header">
          <div className="eyebrow">
            <span>PROJECT {project.number}</span>
            <span className="tiny-line" />
            {project.context}
          </div>
          <h1>
            {project.name}
            <span>.</span>
          </h1>
          <p className="case-summary">{project.summary}</p>
          <p className="case-intro">{project.description}</p>
          <div className="case-links">
            {project.links.map((link, index) => (
              <ExternalLink
                href={link.href}
                className={`button ${index === 0 ? "button-primary" : "button-secondary"}`}
                key={link.href}
              >
                {link.label}
              </ExternalLink>
            ))}
          </div>
        </header>
        <ProjectVisual slug={project.slug} detail />
        <div className="case-body">
          <aside className="case-sidebar">
            <div>
              <span className="mono-label">CONTEXT</span>
              <p>{project.context}</p>
            </div>
            <div>
              <span className="mono-label">FOCUS</span>
              <p>{project.category}</p>
            </div>
            <div>
              <span className="mono-label">
                {project.slug === "traco-eco"
                  ? "CONTRIBUTION AREAS"
                  : "BUILT WITH"}
              </span>
              <Tags items={project.stack} />
            </div>
            <a href={`mailto:${profile.email}`} className="text-link">
              Talk about this project{" "}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </aside>
          <div className="case-content">
            <section>
              <span className="mono-label">01 / THE CONTEXT</span>
              <h2>The problem</h2>
              <p>{project.problem}</p>
              <h2 className="case-subheading">The approach</h2>
              <p>{project.solution}</p>
            </section>
            <section>
              <span className="mono-label">02 / THE WORK</span>
              <h2>
                {project.slug === "traco-eco"
                  ? "Where I contributed"
                  : "Inside the project"}
              </h2>
              <div className="features-grid">
                {project.features.map((feature) => (
                  <div className="feature-item" key={feature.title}>
                    <Check size={17} aria-hidden="true" />
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                ))}
              </div>
            </section>
            <section>
              <span className="mono-label">03 / MY CONTRIBUTION</span>
              <h2>My role in the work</h2>
              <ul className="contribution-list">
                {project.contributions.map((item) => (
                  <li key={item}>
                    <CornerDownRight size={18} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <span className="mono-label">04 / HOW IT FITS TOGETHER</span>
              <h2>
                {project.slug === "splitsafe"
                  ? "The application architecture"
                  : "The workflow"}
              </h2>
              <ol className="architecture-flow">
                {project.workflow.map((step, i) => (
                  <li key={step.title}>
                    <span className="flow-step">0{i + 1}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                    {i < project.workflow.length - 1 && (
                      <ArrowRight
                        size={17}
                        className="flow-arrow"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                ))}
              </ol>
              <p className="case-note">{project.note}</p>
            </section>
          </div>
        </div>
        <div className="next-project">
          <div>
            <span className="mono-label">KEEP EXPLORING</span>
            <Link href={`/projects/${nextProject.slug}/`}>
              {nextProject.name}
              <ArrowRight size={26} aria-hidden="true" />
            </Link>
          </div>
          <Link href="/#contact" className="text-link">
            Let&apos;s connect <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
