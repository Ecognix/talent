import Link from "next/link";
import { CASE_STUDIES, PILLARS, ROSTER } from "../lib/data";

export default function HomePage() {
  const featuredRoster = ROSTER.slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <h1>
              Representing Creators.
              <br />
              <em>Scaling Brand Culture.</em>
            </h1>
            <p className="hero-sub">
              360° talent management, influencer marketing, brand sponsorships, and live bookings for creators, artists, and brands across India.
            </p>
            <div className="hero-actions">
              <Link href="/contact?role=brand" className="btn btn-primary">
                Book Talent / Partner With Us <span>→</span>
              </Link>
              <Link href="/contact?role=talent" className="btn btn-outline">
                Join Our Roster <span>→</span>
              </Link>
            </div>
            <div className="hero-metrics">
              <div>
                <strong>360°</strong>
                <span>TALENT &amp; BRAND HOUSE</span>
              </div>
              <div>
                <strong>PAN-INDIA</strong>
                <span>CREATOR &amp; BRAND REACH</span>
              </div>
              <div>
                <strong>48 HRS</strong>
                <span>MEDIA KIT TURNAROUND</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="stage-card">
              <img
                src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1100&q=85"
                alt="Creator production and talent representation at Vani House"
              />
              <div className="stage-overlay">
                <span className="stage-pill">INFLUENCER MARKETING &amp; TALENT DESK</span>
                <strong>From Brand Rate Cards to High-Converting Campaigns.</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          <span>360° TALENT MANAGEMENT</span>
          <i>✦</i>
          <span>INFLUENCER MARKETING</span>
          <i>✦</i>
          <span>BRAND DEALS &amp; SPONSORSHIPS</span>
          <i>✦</i>
          <span>CREATOR REPRESENTATION</span>
          <i>✦</i>
          <span>LIVE BOOKINGS &amp; APPEARANCES</span>
          <i>✦</i>
          <span>360° TALENT MANAGEMENT</span>
          <i>✦</i>
          <span>INFLUENCER MARKETING</span>
          <i>✦</i>
          <span>BRAND DEALS &amp; SPONSORSHIPS</span>
          <i>✦</i>
          <span>CREATOR REPRESENTATION</span>
          <i>✦</i>
          <span>LIVE BOOKINGS &amp; APPEARANCES</span>
          <i>✦</i>
        </div>
      </div>

      {/* DUAL-PILLAR OVERVIEW */}
      <section className="section wrap">
        <div className="section-head">
          <div>
            <h2>
              Two pillars.
              <br />
              <em>One talent house.</em>
            </h2>
          </div>
          <Link href="/services" className="text-link">
            Explore all services <span>→</span>
          </Link>
        </div>

        <div className="pillar-overview-grid">
          <article className="pillar-overview-card">
            <span className="tab-kicker">CORE PILLAR 01</span>
            <h3>{PILLARS.talent.label}</h3>
            <p>{PILLARS.talent.subtitle}</p>
            <ul className="clean-list">
              <li>Influencer marketing, rate cards, usage rights &amp; ASCI compliance</li>
              <li>PR gatekeeping, content ops &amp; 30–60 day payout tracking</li>
              <li>Brand ambassadorships, commercials &amp; creator collaborations</li>
            </ul>
            <Link href="/services#talent" className="text-link">
              View Talent Management Scope <span>→</span>
            </Link>
          </article>

          <article className="pillar-overview-card">
            <span className="tab-kicker">PILLAR 02</span>
            <h3>{PILLARS.live.label}</h3>
            <p>{PILLARS.live.subtitle}</p>
            <ul className="clean-list">
              <li>Artist booking, campus pro-nights &amp; hospitality riders</li>
              <li>Brand sponsorships &amp; creator-led launch activations</li>
              <li>On-ground production support in Guwahati, Assam &amp; India</li>
            </ul>
            <Link href="/services#live" className="text-link">
              View Live &amp; Activations Scope <span>→</span>
            </Link>
          </article>
        </div>
      </section>

      {/* FEATURED ROSTER */}
      <section className="section section-dark">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>
                Creators &amp; artists
                <br />
                <em>moving culture.</em>
              </h2>
            </div>
            <Link href="/roster" className="text-link">
              Browse full roster ({ROSTER.length}) <span>→</span>
            </Link>
          </div>

          <div className="roster-grid-3">
            {featuredRoster.map((talent) => (
              <article key={talent.id} className="roster-card">
                <div className="roster-photo">
                  <img src={talent.image} alt={`${talent.name} — ${talent.niche}`} loading="lazy" />
                  <div className="roster-overlay">
                    <span className="roster-city">{talent.city}</span>
                    <Link
                      href={`/contact?role=brand&talent=${encodeURIComponent(talent.name)}`}
                      className="btn btn-primary btn-sm"
                    >
                      Request Media Kit →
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
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED WORK PREVIEW */}
      <section className="section wrap">
        <div className="section-head">
          <div>
            <h2>
              Influencer campaigns &amp;
              <br />
              <em>artist portfolios.</em>
            </h2>
          </div>
          <Link href="/work" className="text-link">
            View portfolio work <span>→</span>
          </Link>
        </div>

        <div className="cases-grid">
          {CASE_STUDIES.map((cs) => (
            <Link key={cs.id} href={`/work?case=${cs.id}`} className="case-card">
              <div className="case-image">
                <img src={cs.image} alt={cs.title} loading="lazy" />
                <span className="case-tag">{cs.tag}</span>
              </div>
              <div className="case-body">
                <div className="case-metric">{cs.metricHighlight}</div>
                <h3>{cs.title}</h3>
                <p>{cs.subtitle}</p>
                <span className="text-link">View Portfolio Case →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
