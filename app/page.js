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
              Representing Culture.
              <br />
              <em>Producing the Stage.</em>
            </h1>
            <p className="hero-sub">
              The commercial, creative, and live-execution backbone for creators, artists, celebrities, brands, and concert promoters.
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
                <span>TALENT &amp; STAGE HOUSE</span>
              </div>
              <div>
                <strong>NE + IN</strong>
                <span>REGIONAL &amp; NATIONAL</span>
              </div>
              <div>
                <strong>48 HRS</strong>
                <span>PROPOSAL TURNAROUND</span>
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
                <span className="stage-pill">COMMERCIALS &amp; LIVE STAGES</span>
                <strong>From Brand Rate Cards to Sold-Out Line Arrays.</strong>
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

      {/* DUAL-PILLAR OVERVIEW */}
      <section className="section wrap">
        <div className="section-head">
          <div>
            <h2>
              Two pillars.
              <br />
              <em>One entertainment house.</em>
            </h2>
          </div>
          <Link href="/services" className="text-link">
            Explore all services <span>→</span>
          </Link>
        </div>

        <div className="pillar-overview-grid">
          <article className="pillar-overview-card">
            <span className="tab-kicker">PILLAR 01</span>
            <h3>{PILLARS.talent.label}</h3>
            <p>{PILLARS.talent.subtitle}</p>
            <ul className="clean-list">
              <li>Commercials, rate cards, usage rights &amp; ASCI compliance</li>
              <li>PR gatekeeping, content ops &amp; 30–60 day payout tracking</li>
              <li>College fests, corporate appearances &amp; brand collaborations</li>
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
              <li>Artist booking, Northeast tour routing &amp; rider fulfillment</li>
              <li>Full on-ground stage, line-array sound, LED &amp; licensing</li>
              <li>Title sponsorships &amp; creator-led ticketing hype engine</li>
            </ul>
            <Link href="/services#live" className="text-link">
              View Live Concert Scope <span>→</span>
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
                Voices &amp; performers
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
              Sold-out nights &amp;
              <br />
              <em>high-converting campaigns.</em>
            </h2>
          </div>
          <Link href="/work" className="text-link">
            View case studies <span>→</span>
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
                <span className="text-link">Read Case Study →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
