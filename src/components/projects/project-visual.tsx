import Image from "next/image";
import {
  ArrowRight,
  Braces,
  Database,
  FileText,
  Mail,
  Workflow,
} from "lucide-react";

export function ProjectVisual({
  slug,
  detail = false,
}: {
  slug: string;
  detail?: boolean;
}) {
  if (slug === "splitsafe")
    return (
      <div
        className={`project-visual splitsafe-visual ${detail ? "detail-visual" : ""}`}
      >
        <div className="browser-frame">
          <div className="browser-bar">
            <span className="window-dots">
              <i />
              <i />
              <i />
            </span>
            <span>splitsafe.vercel.app</span>
            <span className="browser-lock">↗</span>
          </div>
          <Image
            src="/images/projects/splitsafe-live.webp"
            alt="Actual SplitSafe landing page showing its group expense interface and example trip balances"
            width={1265}
            height={712}
            sizes="(max-width: 800px) 100vw, 720px"
            className="project-screenshot"
          />
        </div>
        <span className="visual-footnote">CAPTURED FROM THE LIVE PROJECT</span>
      </div>
    );
  if (slug === "ai-reporting")
    return (
      <div
        className={`project-visual reporting-visual ${detail ? "detail-visual" : ""}`}
        role="img"
        aria-label="Sanitized workflow illustration: prepare data, analyze with AI, prepare a report, deliver an email"
      >
        <div className="diagram-label">
          <span className="diagram-dot" /> REPORTING WORKFLOW
        </div>
        <div className="workflow-art">
          <div className="workflow-node">
            <Database />
            <span>Data</span>
          </div>
          <ArrowRight className="workflow-arrow" />
          <div className="workflow-node node-highlight">
            <Workflow />
            <span>AI analysis</span>
          </div>
          <ArrowRight className="workflow-arrow" />
          <div className="workflow-node">
            <Mail />
            <span>Email</span>
          </div>
        </div>
        <div className="diagram-footer">
          <span>PREPARE</span>
          <span>ANALYZE</span>
          <span>DELIVER</span>
        </div>
        <span className="visual-footnote">SANITIZED CONCEPT DIAGRAM</span>
      </div>
    );
  return (
    <div
      className={`project-visual traco-visual ${detail ? "detail-visual" : ""}`}
      role="img"
      aria-label="Traco Eco contribution diagram: requirements, interface design, and API integration support"
    >
      <div className="diagram-label">
        <span className="diagram-dot" /> A UNIVERSITY COLLABORATION
      </div>
      <div className="traco-wordmark">
        traco<span>eco</span>
        <sup>↗</sup>
      </div>
      <div className="traco-parts">
        <span>
          <FileText size={15} /> Requirements
        </span>
        <span>
          <Braces size={15} /> Interface & APIs
        </span>
      </div>
      <span className="visual-footnote">PROJECT CONTRIBUTION ILLUSTRATION</span>
    </div>
  );
}
