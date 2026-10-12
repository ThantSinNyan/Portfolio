import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { Github, Linkedin } from "@/components/ui/social-icons";
import { Brand } from "@/components/ui/brand";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="site-footer container">
      <Link
        href="/#home"
        className="footer-brand"
        aria-label="Thant Sin Nyan — home"
      >
        <Brand />
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
      </Link>
      <div className="footer-links">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub (opens in a new tab)"
        >
          <Github size={18} />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn (opens in a new tab)"
        >
          <Linkedin size={18} />
        </a>
        <a href="#top" className="back-to-top">
          Back to top <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
