"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PILLARS } from "../lib/data";

export default function ServicesView() {
  const [activeTab, setActiveTab] = useState("talent");

  useEffect(() => {
    function syncHash() {
      if (window.location.hash === "#live") setActiveTab("live");
      else if (window.location.hash === "#talent") setActiveTab("talent");
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const pillar = PILLARS[activeTab];

  return (
    <>
      <section className="inner-hero wrap">
        <h1>
          Services built for
          <br />
          <em>talent &amp; live stages.</em>
        </h1>
        <p className="inner-sub">
          Choose a division below to explore our complete 360° management and live concert production capabilities.
        </p>
      </section>

      <section id={activeTab} className="section-tight wrap">
        <div className="pillar-tabs" role="tablist" aria-label="Service Pillars">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "talent"}
            className={`pillar-tab ${activeTab === "talent" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("talent");
              window.history.replaceState(null, "", "#talent");
            }}
          >
            <span className="tab-kicker">PILLAR 01</span>
            <strong>{PILLARS.talent.label}</strong>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "live"}
            className={`pillar-tab ${activeTab === "live" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("live");
              window.history.replaceState(null, "", "#live");
            }}
          >
            <span className="tab-kicker">PILLAR 02</span>
            <strong>{PILLARS.live.label}</strong>
          </button>
        </div>

        <div className="pillar-intro-bar">
          <p>{pillar.subtitle}</p>
          <Link
            href={activeTab === "talent" ? "/contact?role=talent" : "/contact?role=promoter"}
            className="btn btn-primary btn-sm"
          >
            {activeTab === "talent" ? "Apply for Representation →" : "Plan a Concert or Tour →"}
          </Link>
        </div>

        <div className="services-grid-2">
          {pillar.cards.map((card) => (
            <article key={card.num} className="bento-card">
              <div className="bento-top">
                <span className="bento-num">{card.num}</span>
                <span className="bento-arrow">↗</span>
              </div>
              <h3>{card.title}</h3>
              <ul>
                {card.points.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
