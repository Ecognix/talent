"use client";

import Link from "next/link";
import { useState } from "react";
import { FAQS, PROCESS_TIMELINES } from "../lib/data";

export default function PartnersView() {
  const [activeTimeline, setActiveTimeline] = useState("brands");
  const timeline = PROCESS_TIMELINES[activeTimeline];

  return (
    <>
      <section className="inner-hero wrap">
        <h1>
          For Brands, Promoters
          <br />
          <em>&amp; Talent.</em>
        </h1>
        <p className="inner-sub">
          Structured workflows, transparent commercial terms, and reliable on-ground execution across Guwahati, Northeast India, and pan-India.
        </p>
      </section>

      <section className="section-tight wrap">
        <div className="section-head">
          <h2>
            How we <em>work.</em>
          </h2>
          <div className="timeline-toggle" role="tablist" aria-label="Select process timeline">
            <button
              type="button"
              role="tab"
              aria-selected={activeTimeline === "brands"}
              className={activeTimeline === "brands" ? "active" : ""}
              onClick={() => setActiveTimeline("brands")}
            >
              For Brands &amp; Promoters
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTimeline === "talent"}
              className={activeTimeline === "talent" ? "active" : ""}
              onClick={() => setActiveTimeline("talent")}
            >
              For Talent &amp; Artists
            </button>
          </div>
        </div>

        <div className="timeline-grid-2">
          {timeline.steps.map((step) => (
            <article key={step.num} className="timeline-step">
              <span className="step-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap faq-layout">
          <div>
            <h2>
              Clear terms.
              <br />
              <em>Before we sign.</em>
            </h2>
            <p className="section-desc" style={{ marginTop: 18 }}>
              Transparent commissions, ASCI-compliant brand contracts, and reliable Northeast &amp; national payouts.
            </p>
            <Link href="/contact" className="btn btn-primary" style={{ marginTop: 28 }}>
              Start an Inquiry →
            </Link>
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
    </>
  );
}
