import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="not-found container">
      <span className="mono-label">404 / PAGE NOT FOUND</span>
      <h1>A little off the path.</h1>
      <p>
        This page doesn&apos;t exist. My projects are a good place to start.
      </p>
      <Link className="button button-primary" href="/#projects">
        <ArrowLeft size={18} aria-hidden="true" />
        Back to my work
      </Link>
    </main>
  );
}
