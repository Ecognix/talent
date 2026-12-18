"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PARTNERED_BRANDS, TALENT_PORTFOLIOS } from "../lib/data";

export default function WorkView() {
  const [selectedPortfolio, setSelectedPortfolio] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("portfolio");
    if (id) {
      const found = TALENT_PORTFOLIOS.find((p) => p.id === id);
      if (found) setSelectedPortfolio(found);
    }
    function onKeyDown(e) {
      if (e.key === "Escape") setSelectedPortfolio(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <section className="inner-hero wrap">
        <h1>
          Partnered Brands &amp;
          <br />
          <em>Talent Portfolios.</em>
        </h1>
        <p className="inner-sub">
          Brands we partner with for online creator sponsorships and live event deals, alongside curated talent portfolios across diverse niches.
        </p>
      </section>

      <section className="section-tight wrap">
        <div className="section-head" style={{ marginBottom: 28 }}>
          <h2>
            Partnered <em>Brands.</em>
          </h2>
          <Link href="/contact?role=brand" className="text-link">
            Sponsor a Creator or Event →
          </Link>
        </div>

        <div className="brands-grid">
          {PARTNERED_BRANDS.map((b) => (
            <article key={b.name} className="brand-partner-card">
              <span className="tab-kicker">{b.category}</span>
              <h3>{b.name}</h3>
              <p>{b.type}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>
                Creator &amp; Artist <em>Portfolios.</em>
              </h2>
            </div>
            <Link href="/roster" className="text-link">
              View Full Roster →
            </Link>
          </div>

          <div className="cases-grid">
            {TALENT_PORTFOLIOS.map((tp) => (
              <article
                key={tp.id}
                className="case-card case-card-dark"
                onClick={() => setSelectedPortfolio(tp)}
              >
                <div className="case-image">
                  <img src={tp.image} alt={`${tp.title} — ${tp.tag}`} loading="lazy" />
                  <span className="case-tag">{tp.tag}</span>
                </div>
                <div className="case-body">
                  <div className="case-metric">{tp.metricHighlight}</div>
                  <h3>{tp.title}</h3>
                  <p>{tp.subtitle}</p>
                  <button
                    type="button"
                    className="text-link"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPortfolio(tp);
                    }}
                  >
                    Inspect Portfolio →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedPortfolio && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPortfolio.title}
          onClick={() => setSelectedPortfolio(null)}
        >
          <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className="tab-kicker">{selectedPortfolio.tag}</span>
                <h3>{selectedPortfolio.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close portfolio"
                onClick={() => setSelectedPortfolio(null)}
              >
                ✕
              </button>
            </div>

            <div className="case-modal-hero">
              <img src={selectedPortfolio.image} alt={selectedPortfolio.title} />
            </div>

            <div className="case-modal-grid">
              <div>
                <span className="field-label">REPRESENTATION OVERVIEW</span>
                <p>{selectedPortfolio.summary}</p>
              </div>
              <div>
                <span className="field-label">SPONSORSHIP &amp; BOOKING FORMATS</span>
                <div className="partner-chips">
                  {selectedPortfolio.formats.map((fmt) => (
                    <span key={fmt} className="partner-chip">
                      {fmt}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="case-numbers">
              {selectedPortfolio.deliverables.map(([label, val]) => (
                <div key={label}>
                  <small>{label}</small>
                  <strong>{val}</strong>
                </div>
              ))}
            </div>

            <div className="modal-footer-cta">
              <Link
                href={`/contact?role=brand&talent=${encodeURIComponent(selectedPortfolio.title)}`}
                className="btn btn-primary"
              >
                Book {selectedPortfolio.title} / Request Media Kit →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
