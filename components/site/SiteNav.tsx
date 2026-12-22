"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SITE_SECTIONS, type SiteSection, isActive } from "./siteMap";

/** A header menu: a button that opens a short list of related pages. */
function SectionMenu({
  section,
  path,
  open,
  onToggle,
}: {
  section: SiteSection;
  path: string;
  open: boolean;
  onToggle: (open: boolean) => void;
}) {
  const active = section.pages.some((p) => isActive(p.href, path));
  const id = `site-menu-${section.id}`;
  return (
    <div className={`site-menu${open ? " open" : ""}`}>
      <button
        type="button"
        className={`site-menu-button${active ? " active" : ""}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => onToggle(!open)}
      >
        {section.label}
        <svg className="site-caret" viewBox="0 0 10 6" aria-hidden="true">
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {/* Following a link closes the menu, even one to a spot on the same page. */}
      <div id={id} className="site-menu-panel" hidden={!open} onClick={(e) => (e.target as HTMLElement).closest("a") && onToggle(false)}>
        <ul>
          {section.pages.map((p) => {
            const here = isActive(p.href, path);
            return (
              <li key={p.href}>
                <Link href={p.href} className={`site-menu-item${here ? " active" : ""}`} aria-current={here && !p.sub ? "page" : undefined}>
                  <span className="site-menu-label">{p.label}</span>
                  <span className="site-menu-short">{p.short}</span>
                </Link>
                {p.sub && (
                  <ul className="site-menu-sub">
                    {p.sub.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className={path === s.href ? "active" : ""} aria-current={path === s.href ? "page" : undefined}>
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default function SiteNav() {
  const path = usePathname();
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // Close everything after moving to another page.
  useEffect(() => {
    setOpenId(null);
    setMobileOpen(false);
  }, [path]);

  // Close a menu on a click outside it, or on Escape (returning focus to its button).
  useEffect(() => {
    if (!openId && !mobileOpen) return;
    const onDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenId(null);
        setMobileOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const btn = openId ? headerRef.current?.querySelector<HTMLButtonElement>(`[aria-controls="site-menu-${openId}"]`) : null;
      setOpenId(null);
      btn?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openId, mobileOpen]);

  const aboutActive = isActive("/about", path);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="site-header-inner">
        <Link href="/" className="site-brand">
          Neck <span>&amp; Staff</span>
        </Link>
        <button
          type="button"
          className="site-menu-toggle"
          aria-expanded={mobileOpen}
          aria-controls="site-nav"
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" aria-label="Site" className={mobileOpen ? "mobile-open" : ""}>
          {SITE_SECTIONS.map((section) =>
            section.pages.length === 1 && !section.pages[0].sub ? (
              <Link
                key={section.id}
                href={section.pages[0].href}
                className={`site-link${isActive(section.pages[0].href, path) ? " active" : ""}`}
                aria-current={isActive(section.pages[0].href, path) ? "page" : undefined}
              >
                {section.pages[0].label}
              </Link>
            ) : (
              <SectionMenu
                key={section.id}
                section={section}
                path={path}
                open={openId === section.id}
                onToggle={(o) => setOpenId(o ? section.id : null)}
              />
            ),
          )}
          <Link href="/about" className={`site-link${aboutActive ? " active" : ""}`} aria-current={aboutActive ? "page" : undefined}>
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
