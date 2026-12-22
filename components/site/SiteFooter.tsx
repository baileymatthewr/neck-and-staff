"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_SECTIONS, neighbours } from "./siteMap";

/**
 * Shown under every page: Previous / Next for the lessons (in the site map's order),
 * then a small map of the whole site.
 */
export default function SiteFooter() {
  const pathname = usePathname() ?? "/";
  const { prev, next } = neighbours(pathname);

  return (
    <footer className="site-footer">
      {(prev || next) && (
        <nav className="page-turn" aria-label="Previous and next pages">
          {prev ? (
            <Link href={prev.href} className="page-turn-link prev" rel="prev">
              <span className="page-turn-dir">← Previous</span>
              <span className="page-turn-title">{prev.label}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={next.href} className="page-turn-link next" rel="next">
              <span className="page-turn-dir">Next →</span>
              <span className="page-turn-title">{next.label}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}

      <div className="site-footer-map">
        <div className="site-footer-brand">
          <Link href="/" className="site-footer-name">
            Neck <span>&amp; Staff</span>
          </Link>
          <p>Guitar theory, on the neck.</p>
          <p>
            <Link href="/about">About this site</Link>
          </p>
        </div>
        {SITE_SECTIONS.map((section) => (
          <div key={section.id} className="site-footer-col">
            <h2>{section.label}</h2>
            <ul>
              {section.pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} aria-current={pathname === p.href ? "page" : undefined}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
