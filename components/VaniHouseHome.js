"use client";

import { useEffect, useState } from "react";
import {
  BRAND,
  CASE_STUDIES,
  FAQS,
  LEGAL_DOCS,
  PILLARS,
  PROCESS_TIMELINES,
  ROSTER,
  ROSTER_CATEGORIES,
} from "../lib/data";
import SmartInquiryForm from "./SmartInquiryForm";

export default function VaniHouseHome() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropOpen, setServicesDropOpen] = useState(false);

  const [activePillar, setActivePillar] = useState("talent");
  const [activeRosterFilter, setActiveRosterFilter] = useState("All");
  const [activeTimeline, setActiveTimeline] = useState("talent");

  const [inquiryRole, setInquiryRole] = useState("brand");
  const [prefilledTalent, setPrefilledTalent] = useState("");
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);

  const [selectedCase, setSelectedCase] = useState(null);
  const [selectedLegal, setSelectedLegal] = useState(null);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setServicesDropOpen(false);
        setInquiryModalOpen(false);
        setSelectedCase(null);
        setSelectedLegal(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredRoster =
    activeRosterFilter === "All"
      ? ROSTER
      : ROSTER.filter((item) => item.category === activeRosterFilter);

  function openInquiry({ role = "brand", talent = "", useModal = true } = {}) {
    setInquiryRole(role);
    if (talent) setPrefilledTalent(talent);
    setMobileMenuOpen(false);
    if (useModal) {
      setInquiryModalOpen(true);
    } else {
      const el = document.getElementById("book");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }

  function jumpToPillar(pillarId) {
    setActivePillar(pillarId);
    setServicesDropOpen(false);
    setMobileMenuOpen(false);
    const el = document.getElementById("services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  const currentPillar = PILLARS[activePillar];
  const currentTimeline = PROCESS_TIMELINES[activeTimeline];

  return (
    <div id="top" className="vh-root">
      {/* NAVIGATION BAR */}
      <header className="site-header">
        <div className="header-inner">
          <a href="#top" className="brand" aria-label="Vani House home">
            <span className="brand-mark" aria-hidden="true">
              <i />
              <i />
            </span>
            <span>
              VANI HOUSE
              <small>TALENT &amp; LIVE CONCERT HOUSE</small>
            </span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>

          <nav className={`nav ${mobileMenuOpen ? "open" : ""}`} aria-label="Main navigation">
            <a href="#top" onClick={() => setMobileMenuOpen(false)}>
              Home
            </a>

            <div
              className="nav-dropdown"
              onMouseEnter={() => setServicesDropOpen(true)}
              onMouseLeave={() => setServicesDropOpen(false)}
            >
              <button
                type="button"
                className="nav-drop-btn"
                aria-expanded={servicesDropOpen}
                onClick={() => setServicesDropOpen((v) => !v)}
              >
                Services <span className="caret">▾</span>
              </button>
              <div className={`nav-drop-menu ${servicesDropOpen ? "show" : ""}`}>
                <button type="button" onClick={() => jumpToPillar("talent")}>
                  <strong>Talent Management</strong>
                  <small>360° creator, artist &amp; celebrity desk</small>
                </button>
                <button type="button" onClick={() => jumpToPillar("live")}>
                  <strong>Live Concerts &amp; Events</strong>
                  <small>Bookings, touring, production &amp; sponsors</small>
                </button>
              </div>
            </div>

            <a href="#roster" onClick={() => setMobileMenuOpen(false)}>
              Roster
            </a>
            <a href="#work" onClick={() => setMobileMenuOpen(false)}>
              Work
            </a>
            <a
              href="#process"
              onClick={() => {
                setActiveTimeline("brands");
                setMobileMenuOpen(false);
              }}
            >
              For Brands &amp; Promoters
            </a>

            <button
              type="button"
              className="btn btn-primary nav-cta"
              onClick={() => openInquiry({ role: "brand", useModal: true })}
            >
              Contact / Book Talent
            </button>
          </nav>
        </div>
      </header>

      <main>
        {/* A. HERO SECTION */}
        <section className="hero">
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="live-dot" />
                GUWAHATI · NORTHEAST INDIA · PAN-INDIA OPERATIONS
              </div>
              <h1>
                Representing Culture.
                <br />
                <em>Producing the Stage.</em>
              </h1>
              <p className="hero-sub">
                Vani House is the commercial, creative, and live-execution backbone for creators, artists, celebrities, D2C brands, and touring concert promoters.
              </p>
              <div className="hero-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => openInquiry({ role: "brand", useModal: true })}
                >
                  Book Talent / Partner With Us <span>→</span>
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => openInquiry({ role: "talent", useModal: true })}
                >
                  Join Our Roster <span>→</span>
                </button>
              </div>
              <div className="hero-metrics">
                <div>
                  <strong>360°</strong>
                  <span>TALENT &amp; STAGE HOUSE</span>
                </div>
                <div>
                  <strong>NE + IN</strong>
                  <span>REGIONAL &amp; NATIONAL</span>
                </div>
                <div>
                  <strong>48 HRS</strong>
                  <span>CURATED DECK TURNAROUND</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="stage-card">
                <img
                  src="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1100&q=85"
                  alt="Live concert stage lighting and crowd at Vani House production"
                />
                <div className="stage-overlay">
                  <span className="stage-pill">SHOWTIME &amp; COMMERCIALS</span>
                  <strong>From Brand Rate Cards to Sold-Out Line Arrays.</strong>
                </div>
              </div>
              <div className="floating-stat">
                <span>TWO INTEGRATED PILLARS</span>
                <strong>Talent Desk + Concert Production</strong>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE TICKER */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            <span>360° TALENT MANAGEMENT</span>
            <i>✦</i>
            <span>LIVE CONCERT PRODUCTION</span>
            <i>✦</i>
            <span>BRAND SPONSORSHIPS</span>
            <i>✦</i>
            <span>ARTIST BOOKINGS &amp; TOURING</span>
            <i>✦</i>
            <span>CREATOR TICKETING ENGINE</span>
            <i>✦</i>
            <span>360° TALENT MANAGEMENT</span>
            <i>✦</i>
            <span>LIVE CONCERT PRODUCTION</span>
            <i>✦</i>
            <span>BRAND SPONSORSHIPS</span>
            <i>✦</i>
            <span>ARTIST BOOKINGS &amp; TOURING</span>
            <i>✦</i>
            <span>CREATOR TICKETING ENGINE</span>
            <i>✦</i>
          </div>
        </div>

        {/* B. DUAL-PILLAR SERVICE ARCHITECTURE */}
        <section id="services" className="section wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                <span className="square" /> DUAL-PILLAR ARCHITECTURE
              </div>
              <h2>
                One house.
                <br />
                <em>Complete 360° execution.</em>
              </h2>
            </div>
            <p className="section-desc">
              Switch between our Talent &amp; Celebrity Management desk and our Live Concert &amp; Touring division.
            </p>
          </div>

          <div className="pillar-tabs" role="tablist" aria-label="Service Pillars">
            <button
              type="button"
              role="tab"
              aria-selected={activePillar === "talent"}
              className={`pillar-tab ${activePillar === "talent" ? "active" : ""}`}
              onClick={() => setActivePillar("talent")}
            >
              <span className="tab-kicker">PILLAR 01</span>
              <strong>360° Talent, Creator &amp; Celebrity Management</strong>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activePillar === "live"}
              className={`pillar-tab ${activePillar === "live" ? "active" : ""}`}
              onClick={() => setActivePillar("live")}
            >
              <span className="tab-kicker">PILLAR 02</span>
              <strong>Live Concerts, Touring &amp; Event Management</strong>
            </button>
          </div>

          <div className="pillar-intro-bar">
            <p>{currentPillar.subtitle}</p>
            <button
              type="button"
              className="text-link"
              onClick={() =>
                openInquiry({
                  role: activePillar === "talent" ? "talent" : "promoter",
                  useModal: true,
                })
              }
            >
              {activePillar === "talent" ? "Apply for representation" : "Plan a concert or tour"} →
            </button>
          </div>

          <div className={`bento-grid ${activePillar === "live" ? "bento-6" : "bento-5"}`}>
            {currentPillar.cards.map((card) => (
              <article key={card.num} className="bento-card">
                <div className="bento-top">
                  <span className="bento-num">{card.num}</span>
                  <span className="bento-arrow">↗</span>
                </div>
                <h3>{card.title}</h3>
                <ul>
                  {card.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* C. TALENT ROSTER SHOWCASE */}
        <section id="roster" className="section section-alt">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <span className="square" /> TALENT ROSTER
                </div>
                <h2>
                  Voices &amp; performers
                  <br />
                  <em>moving culture.</em>
                </h2>
              </div>
              <p className="section-desc">
                Vetted creators, indie musicians, DJs, and live hosts represented for brand campaigns, college pro-nights, and national tours.
              </p>
            </div>

            <div className="filter-scroll" role="tablist" aria-label="Filter talent roster">
              {ROSTER_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeRosterFilter === cat}
                  className={`filter-chip ${activeRosterFilter === cat ? "active" : ""}`}
                  onClick={() => setActiveRosterFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="roster-grid">
              {filteredRoster.map((talent) => (
                <article key={talent.id} className="roster-card">
                  <div className="roster-photo">
                    <img src={talent.image} alt={`${talent.name} — ${talent.niche}`} loading="lazy" />
                    <div className="roster-overlay">
                      <span className="roster-city">{talent.city}</span>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() =>
                          openInquiry({
                            role: "brand",
                            talent: `${talent.name} (${talent.niche})`,
                            useModal: true,
                          })
                        }
                      >
                        Request Media Kit / Book →
                      </button>
                    </div>
                  </div>
                  <div className="roster-body">
                    <div className="roster-meta">
                      <span>{talent.category}</span>
                    </div>
                    <h3>{talent.name}</h3>
                    <p className="roster-niche">{talent.niche}</p>
                    <div className="roster-stats">
                      <div>
                        <small>REACH</small>
                        <strong>{talent.reach}</strong>
                      </div>
                      <div>
                        <small>ENGAGEMENT</small>
                        <strong>{talent.engagement}</strong>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="roster-mobile-cta"
                      onClick={() =>
                        openInquiry({
                          role: "brand",
                          talent: `${talent.name} (${talent.niche})`,
                          useModal: true,
                        })
                      }
                    >
                      Book for Campaign or Show →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* D. INTERACTIVE "HOW WE WORK" PROCESS */}
        <section id="process" className="section wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                <span className="square" /> HOW WE WORK
              </div>
              <h2>
                Structured pipelines.
                <br />
                <em>Zero guesswork.</em>
              </h2>
            </div>
            <div className="timeline-toggle" role="tablist" aria-label="Select process timeline">
              <button
                type="button"
                role="tab"
                aria-selected={activeTimeline === "talent"}
                className={activeTimeline === "talent" ? "active" : ""}
                onClick={() => setActiveTimeline("talent")}
              >
                For Talent &amp; Artists
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTimeline === "brands"}
                className={activeTimeline === "brands" ? "active" : ""}
                onClick={() => setActiveTimeline("brands")}
              >
                For Brands &amp; Promoters
              </button>
            </div>
          </div>

          <div className="timeline-grid">
            {currentTimeline.steps.map((step) => (
              <article key={step.num} className="timeline-step">
                <div className="step-head">
                  <span className="step-num">{step.num}</span>
                  <span className="step-line" aria-hidden="true" />
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* E. LIVE EVENTS & CAMPAIGN CASE STUDIES */}
        <section id="work" className="section section-alt">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <span className="square" /> SELECTED WORK
                </div>
                <h2>
                  Sold-out nights &amp;
                  <br />
                  <em>high-converting campaigns.</em>
                </h2>
              </div>
              <p className="section-desc">
                Select any case study to inspect our production scope, sponsorship packaging, and campaign attribution.
              </p>
            </div>

            <div className="cases-grid">
              {CASE_STUDIES.map((cs) => (
                <article
                  key={cs.id}
                  className="case-card"
                  onClick={() => setSelectedCase(cs)}
                >
                  <div className="case-image">
                    <img src={cs.image} alt={cs.title} loading="lazy" />
                    <span className="case-tag">{cs.tag}</span>
                  </div>
                  <div className="case-body">
                    <div className="case-metric">{cs.metricHighlight}</div>
                    <h3>{cs.title}</h3>
                    <p>{cs.subtitle}</p>
                    <button
                      type="button"
                      className="text-link"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCase(cs);
                      }}
                    >
                      View Case Study Breakdown →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* F. SMART MULTI-ROLE INQUIRY & BOOKING SYSTEM */}
        <section id="book" className="section wrap">
          <div className="inquiry-layout">
            <div className="inquiry-copy">
              <div className="eyebrow">
                <span className="square" /> BOOKINGS &amp; REPRESENTATION
              </div>
              <h2>
                Tell us who you are.
                <br />
                <em>We&apos;ll take it from here.</em>
              </h2>
              <p>
                Whether you&apos;re a brand launching across the Northeast, a college or national promoter locking an artist &amp; stage crew, or a creator ready for 360° representation—select your role to get started.
              </p>
              <div className="direct-channels">
                <div>
                  <span>TALENT &amp; MANAGEMENT DESK</span>
                  <a href={`mailto:${BRAND.talentEmail}`}>{BRAND.talentEmail}</a>
                </div>
                <div>
                  <span>SPONSORSHIPS &amp; CONCERT PRODUCTION</span>
                  <a href={`mailto:${BRAND.partnerEmail}`}>{BRAND.partnerEmail}</a>
                </div>
                <div>
                  <span>BOOKING LINE / WHATSAPP</span>
                  <a
                    href={`https://wa.me/${BRAND.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {BRAND.phoneDisplay} (WhatsApp Direct ↗)
                  </a>
                </div>
              </div>
            </div>

            <div className="inquiry-panel">
              <SmartInquiryForm
                initialRole={inquiryRole}
                prefilledTalent={prefilledTalent}
                onClearTalent={() => setPrefilledTalent("")}
              />
            </div>
          </div>
        </section>

        {/* G. TRUST & FAQ SECTION */}
        <section id="faq" className="section section-alt">
          <div className="wrap faq-layout">
            <div>
              <div className="eyebrow">
                <span className="square" /> TRUST &amp; OPERATIONS
              </div>
              <h2>
                Clear terms.
                <br />
                <em>Before we sign.</em>
              </h2>
              <p className="section-desc" style={{ marginTop: 18 }}>
                Transparent commissions, ASCI-compliant brand contracts, and reliable Northeast &amp; national payouts.
              </p>
            </div>
            <div className="faq-list">
              {FAQS.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* H. FOOTER */}
      <footer className="footer">
        <div className="wrap">
          <div className="footer-top">
            <div>
              <div className="eyebrow">
                <span className="square" /> VANI HOUSE · GUWAHATI &amp; PAN-INDIA
              </div>
              <h2>
                Ready for the next
                <br />
                <em>campaign or headline show?</em>
              </h2>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => openInquiry({ role: "brand", useModal: true })}
            >
              Book Talent / Partner With Us <span>→</span>
            </button>
          </div>

          <div className="footer-grid">
            <div>
              <a href="#top" className="brand">
                <span className="brand-mark" aria-hidden="true">
                  <i />
                  <i />
                </span>
                <span>
                  VANI HOUSE
                  <small>360° TALENT &amp; LIVE HOUSE</small>
                </span>
              </a>
              <p className="footer-about">
                Boutique 360° talent representation, brand sponsorships, and live concert production house. {BRAND.location}.
              </p>
            </div>

            <div>
              <span className="footer-label">NAVIGATION</span>
              <a href="#services" onClick={() => setActivePillar("talent")}>Talent Management</a>
              <a href="#services" onClick={() => setActivePillar("live")}>Live Concerts &amp; Touring</a>
              <a href="#roster">Roster</a>
              <a href="#work">Selected Work</a>
              <a href="#faq">FAQ</a>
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

      {/* QUICK INQUIRY MODAL */}
      {inquiryModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Vani House Inquiry"
          onClick={() => setInquiryModalOpen(false)}
        >
          <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <div className="eyebrow">
                  <span className="square" /> VANI HOUSE BOOKING &amp; A&amp;R DESK
                </div>
                <h3>Start a Conversation</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close modal"
                onClick={() => setInquiryModalOpen(false)}
              >
                ✕
              </button>
            </div>
            <SmartInquiryForm
              initialRole={inquiryRole}
              prefilledTalent={prefilledTalent}
              onClearTalent={() => setPrefilledTalent("")}
              compact
            />
          </div>
        </div>
      )}

      {/* CASE STUDY DETAIL MODAL */}
      {selectedCase && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCase.title}
          onClick={() => setSelectedCase(null)}
        >
          <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <div className="eyebrow">
                  <span className="square" /> {selectedCase.tag}
                </div>
                <h3>{selectedCase.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close case study"
                onClick={() => setSelectedCase(null)}
              >
                ✕
              </button>
            </div>

            <div className="case-modal-hero">
              <img src={selectedCase.image} alt={selectedCase.title} />
            </div>

            <div className="case-modal-grid">
              <div>
                <span className="field-label">THE CHALLENGE</span>
                <p>{selectedCase.challenge}</p>
              </div>
              <div>
                <span className="field-label">ROLE PLAYED</span>
                <p className="accent-text">{selectedCase.rolePlayed}</p>
                <span className="field-label" style={{ marginTop: 18 }}>BRAND PARTNERS</span>
                <div className="partner-chips">
                  {selectedCase.brandPartners.map((bp) => (
                    <span key={bp} className="partner-chip">{bp}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="case-numbers">
              {selectedCase.keyNumbers.map(([label, val]) => (
                <div key={label}>
                  <small>{label}</small>
                  <strong>{val}</strong>
                </div>
              ))}
            </div>

            <div className="modal-footer-cta">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  const title = selectedCase.title;
                  setSelectedCase(null);
                  openInquiry({
                    role: "promoter",
                    talent: `Similar scope to ${title}`,
                    useModal: true,
                  });
                }}
              >
                Plan a Similar Project With Us →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LEGAL MODAL */}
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
                <div className="eyebrow">
                  <span className="square" /> VANI HOUSE COMPLIANCE
                </div>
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
            <p style={{ color: "var(--muted)", lineHeight: 1.7, marginTop: 12 }}>
              {selectedLegal.body}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
