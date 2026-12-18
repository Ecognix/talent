"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BRAND, LEGAL_DOCS } from "../lib/data";

export function BrandMark() {
  return (
    <Link href="/" className="brand" aria-label="Vani House home">
      <span className="brand-mark" aria-hidden="true">
        <i />
        <i />
      </span>
      <span>
        VANI HOUSE
        <small>360° TALENT &amp; BRAND HOUSE</small>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setDropOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setDropOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <BrandMark />

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span />
          <span />
        </button>

        <nav className={`nav ${mobileOpen ? "open" : ""}`} aria-label="Main navigation">
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={() => setMobileOpen(false)}>
            Home
          </Link>

          <div
            className="nav-dropdown"
            onMouseEnter={() => setDropOpen(true)}
            onMouseLeave={() => setDropOpen(false)}
          >
            <button
              type="button"
              className={`nav-drop-btn ${pathname === "/services" ? "active" : ""}`}
              aria-expanded={dropOpen}
              onClick={() => setDropOpen((v) => !v)}
            >
              Services <span className="caret">▾</span>
            </button>
            <div className={`nav-drop-menu ${dropOpen ? "show" : ""}`}>
              <Link href="/services#talent" onClick={() => { setDropOpen(false); setMobileOpen(false); }}>
                <strong>Talent Management</strong>
                <small>360° creator, artist &amp; celebrity desk</small>
              </Link>
              <Link href="/services#live" onClick={() => { setDropOpen(false); setMobileOpen(false); }}>
                <strong>Live Concerts &amp; Events</strong>
                <small>Bookings, touring, production &amp; sponsors</small>
              </Link>
            </div>
          </div>

          <Link href="/roster" aria-current={pathname === "/roster" ? "page" : undefined} onClick={() => setMobileOpen(false)}>
            Roster
          </Link>
          <Link href="/work" aria-current={pathname === "/work" ? "page" : undefined} onClick={() => setMobileOpen(false)}>
            Work
          </Link>
          <Link href="/partners" aria-current={pathname === "/partners" ? "page" : undefined} onClick={() => setMobileOpen(false)}>
            For Brands &amp; Promoters
          </Link>

          <Link href="/contact" className="btn btn-primary nav-cta" onClick={() => setMobileOpen(false)}>
            Contact / Book Talent
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const [selectedLegal, setSelectedLegal] = useState(null);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") setSelectedLegal(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <footer className="footer">
        <div className="wrap">
          <div className="footer-top">
            <div>
              <h2>
                Ready for the next
                <br />
                <em>campaign or headline show?</em>
              </h2>
            </div>
            <Link href="/contact" className="btn btn-primary">
              Book Talent / Partner With Us <span>→</span>
            </Link>
          </div>

          <div className="footer-grid">
            <div>
              <BrandMark />
              <p className="footer-about">
                Boutique 360° talent representation, influencer marketing, brand sponsorships, and live bookings. {BRAND.location}.
              </p>
            </div>

            <div>
              <span className="footer-label">EXPLORE</span>
              <Link href="/services#talent">Talent Management</Link>
              <Link href="/services#live">Live Concerts &amp; Touring</Link>
              <Link href="/roster">Talent Roster</Link>
              <Link href="/work">Selected Work</Link>
              <Link href="/partners">For Brands &amp; Promoters</Link>
            </div>

            <div>
              <span className="footer-label">DIRECT DESKS</span>
              <a href={`mailto:${BRAND.talentEmail}`}>Management: {BRAND.talentEmail}</a>
              <a href={`mailto:${BRAND.partnerEmail}`}>Press &amp; Sponsors: {BRAND.partnerEmail}</a>
              <a
                href={`https://wa.me/${BRAND.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp: {BRAND.phoneDisplay}
              </a>
              <p>{BRAND.location}</p>
            </div>

            <div>
              <span className="footer-label">SOCIAL &amp; LEGAL</span>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">YouTube ↗</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <button type="button" className="footer-legal-btn" onClick={() => setSelectedLegal(LEGAL_DOCS.privacy)}>
                Privacy Policy
              </button>
              <button type="button" className="footer-legal-btn" onClick={() => setSelectedLegal(LEGAL_DOCS.terms)}>
                Terms of Engagement
              </button>
              <button type="button" className="footer-legal-btn" onClick={() => setSelectedLegal(LEGAL_DOCS.asci)}>
                ASCI Disclosure Notice
              </button>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 VANI HOUSE ENTERTAINMENT. ALL RIGHTS RESERVED.</span>
            <span>{BRAND.location.toUpperCase()}</span>
          </div>
        </div>
      </footer>

      {selectedLegal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedLegal.title}
          onClick={() => setSelectedLegal(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <h3>{selectedLegal.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close legal notice"
                onClick={() => setSelectedLegal(null)}
              >
                ✕
              </button>
            </div>
            <p className="legal-body">{selectedLegal.body}</p>
          </div>
        </div>
      )}
    </>
  );
}
