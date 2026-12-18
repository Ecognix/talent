"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CASE_STUDIES } from "../lib/data";

export default function WorkView() {
  const [selectedCase, setSelectedCase] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("case");
    if (id) {
      const found = CASE_STUDIES.find((c) => c.id === id);
      if (found) setSelectedCase(found);
    }
    function onKeyDown(e) {
      if (e.key === "Escape") setSelectedCase(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <section className="inner-hero wrap">
        <h1>
          Creator &amp; Artist <em>Portfolios.</em>
        </h1>
        <p className="inner-sub">
          High-converting influencer marketing campaigns, D2C product launches, and artist brand endorsements across India.
        </p>
      </section>

      <section className="section-tight wrap">
        <div className="cases-grid">
          {CASE_STUDIES.map((cs) => (
            <article key={cs.id} className="case-card" onClick={() => setSelectedCase(cs)}>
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
                  View Case Study →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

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
                <span className="tab-kicker">{selectedCase.tag}</span>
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
                <span className="field-label" style={{ marginTop: 18 }}>
                  BRAND PARTNERS
                </span>
                <div className="partner-chips">
                  {selectedCase.brandPartners.map((bp) => (
                    <span key={bp} className="partner-chip">
                      {bp}
                    </span>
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
              <Link
                href={`/contact?role=promoter&talent=${encodeURIComponent(`Similar scope to ${selectedCase.title}`)}`}
                className="btn btn-primary"
              >
                Plan a Similar Project With Us →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
