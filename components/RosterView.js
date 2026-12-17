"use client";

import Link from "next/link";
import { useState } from "react";
import { ROSTER, ROSTER_CATEGORIES } from "../lib/data";

export default function RosterView() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? ROSTER
      : ROSTER.filter((item) => item.category === activeCategory);

  return (
    <>
      <section className="inner-hero wrap">
        <h1>
          Voices &amp; performers
          <br />
          <em>moving culture.</em>
        </h1>
        <p className="inner-sub">
          Filter our vetted roster of creators, musicians, DJs, and live hosts for brand campaigns, college fests, and national tours.
        </p>
      </section>

      <section className="section-tight wrap">
        <div className="filter-scroll" role="tablist" aria-label="Filter talent roster">
          {ROSTER_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`filter-chip ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="roster-grid-3">
          {filtered.map((talent) => {
            const bookHref = `/contact?role=brand&talent=${encodeURIComponent(
              `${talent.name} (${talent.niche})`
            )}`;
            return (
              <article key={talent.id} className="roster-card">
                <div className="roster-photo">
                  <img src={talent.image} alt={`${talent.name} — ${talent.niche}`} loading="lazy" />
                  <div className="roster-overlay">
                    <span className="roster-city">{talent.city}</span>
                    <Link href={bookHref} className="btn btn-primary btn-sm">
                      Request Media Kit / Book →
                    </Link>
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
                  <Link href={bookHref} className="roster-mobile-cta">
                    Book for Campaign or Show →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
