import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  ChartNoAxesCombined,
  Code2,
  Database,
  Download,
  GitBranch,
  GraduationCap,
  LayoutTemplate,
  Mail,
  MapPin,
  Workflow,
} from "lucide-react";
import { Github, Linkedin } from "@/components/ui/social-icons";
import {
  education,
  experience,
  languages,
  profile,
  projects,
  skillGroups,
} from "@/data/portfolio";
import { CopyEmail } from "@/components/ui/copy-email";
import { ExternalLink, SectionHeading, Tags } from "@/components/ui/elements";
import { ProjectCard } from "@/components/projects/project-card";
import { SystemArt } from "./system-art";

export function Hero() {
  return (
    <section id="home" className="hero container" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="availability">
            <span className="status-dot" />
            {profile.status}
          </div>
          <p className="hero-intro">HELLO, I&apos;M</p>
          <h1 id="hero-title">
            Thant
            <br />
            Sin Nyan<span className="name-dot">.</span>
          </h1>
          <p className="hero-role">
            Software Developer <span>/</span> Data & AI Automation
          </p>
          <p className="hero-statement">{profile.statement}</p>
          <p className="hero-description">{profile.introduction}</p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              View my projects <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a href="#contact" className="button button-secondary">
              Get in touch <ArrowRight size={17} aria-hidden="true" />
            </a>
            {profile.resume && (
              <a
                href={profile.resume}
                download
                className="button button-secondary"
              >
                Download CV <Download size={17} aria-hidden="true" />
              </a>
            )}
          </div>
          <div className="hero-social">
            <span>
              <MapPin size={14} aria-hidden="true" />
              {profile.location}
            </span>
            <span className="social-divider" />
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in a new tab)"
            >
              <Github size={17} /> <span>GitHub</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
            >
              <Linkedin size={17} /> <span>LinkedIn</span>
            </a>
          </div>
        </div>
        <SystemArt />
      </div>
      <div className="hero-bottom">
        <div className="hero-tech">
          <span className="mono-label">WORKING WITH</span>
          {profile.featuredSkills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
        <a href="#projects" className="scroll-link">
          SCROLL TO EXPLORE <ArrowDown size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section container">
      <SectionHeading
        number="01"
        label="SELECTED WORK"
        title="Ideas, put into practice."
        description="A selection of full-stack development, AI automation, and collaborative project work."
      />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            featured={index === 0}
          />
        ))}
      </div>
      <div className="section-end">
        <span>Curious about the code?</span>
        <ExternalLink href={profile.github} className="text-link">
          Explore my GitHub
        </ExternalLink>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <SectionHeading
          number="02"
          label="A LITTLE ABOUT ME"
          title="Curious by nature. Practical by choice."
        />
        <div className="about-grid">
          <div className="about-copy">
            {profile.about.map((text, i) => (
              <p className={i === 0 ? "lead" : ""} key={text}>
                {text}
              </p>
            ))}
          </div>
          <div className="about-aside">
            <div className="about-location">
              <MapPin size={20} aria-hidden="true" />
              <div>
                <span className="mono-label">BASED IN</span>
                <strong>Bangkok, Thailand</strong>
              </div>
              <span className="location-mark" aria-hidden="true">
                ↗
              </span>
            </div>
            <div className="interests">
              <span className="mono-label">WHERE I WANT TO GROW</span>
              <ul>
                {profile.interests.map((item) => (
                  <li key={item}>
                    <ArrowUpRight size={15} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="personal-note">
              <Braces size={22} aria-hidden="true" />
              <p>
                I enjoy connecting the dots between
                <br className="desktop-break" /> people, software, and data.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section container">
      <SectionHeading
        number="03"
        label="EXPERIENCE"
        title="Learning through real work."
        description="Technical work shaped by business needs, collaboration, and hands-on practice."
      />
      <div className="experience-list">
        {experience.map((job) => (
          <article
            className={`experience-row ${job.current ? "is-current" : ""}`}
            key={job.company}
          >
            <div className="experience-meta">
              <span className="timeline-point" />
              <p className="job-date">{job.dates}</p>
              <p className="job-location">{job.location}</p>
              {job.current && (
                <span className="current-badge">
                  <span className="status-dot" />
                  CURRENT ROLE
                </span>
              )}
            </div>
            <div className="experience-content">
              <h3>{job.role}</h3>
              <p className="job-company">{job.company}</p>
              <ul className="job-details">
                {job.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Tags items={job.technologies} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const skillIcons = {
  code: Code2,
  layout: LayoutTemplate,
  database: Database,
  chart: ChartNoAxesCombined,
  workflow: Workflow,
  git: GitBranch,
};

export function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <SectionHeading
          number="04"
          label="MY TOOLKIT"
          title="The tools behind the work."
          description="Technologies and practices I use across projects, coursework, and my internship."
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = skillIcons[group.icon as keyof typeof skillIcons];
            return (
              <article className="skill-card" key={group.name}>
                <div className="skill-card-heading">
                  <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                  <span className="skill-index">0{index + 1}</span>
                </div>
                <h3>{group.name}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="section container">
      <SectionHeading
        number="05"
        label="EDUCATION & LEARNING"
        title="A foundation to build on."
      />
      <div className="education-grid">
        <article className="degree-card">
          <div className="degree-top">
            <span className="degree-icon">
              <GraduationCap size={28} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="graduated-badge">{education.status}</span>
          </div>
          <p className="mono-label">{education.dates}</p>
          <h3>{education.degree}</h3>
          <p className="degree-specialization">{education.specialization}</p>
          <p className="university">{education.university}</p>
          <p className="degree-location">
            Bangkok, Thailand · Taught in {education.instruction}
          </p>
          <Tags items={education.subjects} />
        </article>
        <div className="education-aside">
          <article className="learning-card">
            <span className="mono-label">CONTINUING TO LEARN</span>
            <h3>Data, with a purpose.</h3>
            <p>{education.learning}</p>
          </article>
          <article className="languages-card">
            <span className="mono-label">LANGUAGES</span>
            <dl>
              {languages.map((language) => (
                <div key={language.name}>
                  <dt>{language.name}</dt>
                  <dd>{language.level}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-inner">
        <div className="eyebrow">
          <span>06</span>
          <span className="tiny-line" />
          LET&apos;S CONNECT
        </div>
        <div className="contact-grid">
          <div>
            <h2>
              Have a project or
              <br />
              opportunity <span>in mind?</span>
            </h2>
            <p>
              I&apos;m interested in opportunities involving software
              development, data systems, AI automation, and technology-driven
              problem-solving.
            </p>
            <div className="contact-email">
              <a href={`mailto:${profile.email}`}>
                {profile.email}
                <ArrowUpRight size={24} aria-hidden="true" />
              </a>
              <CopyEmail />
            </div>
            <div className="contact-links">
              <ExternalLink
                href={profile.linkedin}
                className="button button-secondary"
              >
                <Linkedin size={17} aria-hidden="true" />
                LinkedIn
              </ExternalLink>
              <ExternalLink
                href={profile.github}
                className="button button-secondary"
              >
                <Github size={17} aria-hidden="true" />
                GitHub
              </ExternalLink>
            </div>
          </div>
          <div className="contact-aside">
            <span className="contact-symbol" aria-hidden="true">
              <Mail strokeWidth={0.8} />
            </span>
            <div>
              <span className="status-dot" />
              <span>Open to junior & graduate roles</span>
            </div>
            <p>
              Based in Bangkok.
              <br />
              Ready for the next chapter.
            </p>
            <Link href="/#projects" className="text-link">
              Get to know my work <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
