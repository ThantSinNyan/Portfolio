"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation, profile } from "@/data/portfolio";
import { Brand } from "@/components/ui/brand";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isHome) return;
    const updateSection = () => {
      const visible = navigation
        .map(({ id }) => document.getElementById(id))
        .filter((element): element is HTMLElement => element !== null);
      const position = window.innerHeight * 0.32;
      const current = visible
        .filter((element) => element.getBoundingClientRect().top <= position)
        .sort(
          (a, b) =>
            b.getBoundingClientRect().top - a.getBoundingClientRect().top,
        )[0];
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8
      )
        setActive("contact");
      else if (current) setActive(current.id);
    };
    let queued = false;
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(() => {
          updateSection();
          queued = false;
        });
      }
    };
    updateSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    // The disclosure follows the links in desktop order; move keyboard focus
    // into the visible mobile menu when it opens.
    header.current?.querySelector<HTMLAnchorElement>(".main-nav a")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const onOutside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 1000) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div className="header-inner container">
        <a
          href={isHome ? "#home" : "/"}
          className="brand-link"
          aria-label="Thant Sin Nyan — home"
          onClick={() => setOpen(false)}
        >
          <Brand />
          <span className="brand-name">
            Thant Sin Nyan<span className="brand-period">.</span>
          </span>
        </a>
        <nav
          aria-label="Main navigation"
          id="main-navigation"
          className={`main-nav ${open ? "is-open" : ""}`}
        >
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`${isHome ? "" : "/"}#${item.id}`}
              aria-current={
                isHome && active === item.id ? "location" : undefined
              }
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-contact" href={`mailto:${profile.email}`}>
          Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <button
          className="menu-button"
          ref={menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
