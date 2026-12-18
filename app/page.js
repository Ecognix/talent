import Link from "next/link";
import { PARTNERED_BRANDS, PILLARS, ROSTER, TALENT_PORTFOLIOS } from "../lib/data";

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
              Representing Talent.
              <br />
              <em>Scaling Brand Culture.</em>
            </h1>
            <p className="hero-sub">
              360° creator, influencer &amp; artist management across all niches—plus dedicated live concert &amp; event production across India.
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
                <span>ALL-NICHE MANAGEMENT</span>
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
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1100&q=85"
                alt="Editorial creator and talent representation at Vani House"
              />
              <div className="stage-overlay">
                <span className="stage-pill">CREATORS · INFLUENCERS · ARTISTS</span>
                <strong>Online Sponsorships, Brand Deals &amp; 360° Representation.</strong>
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
          <span>CREATOR &amp; INFLUENCER REPRESENTATION</span>
          <i>✦</i>
          <span>ONLINE BRAND SPONSORSHIPS</span>
          <i>✦</i>
          <span>ALL-NICHE ROSTER</span>
          <i>✦</i>
          <span>LIVE CONCERTS &amp; TOURING</span>
          <i>✦</i>
          <span>360° TALENT MANAGEMENT</span>
          <i>✦</i>
          <span>CREATOR &amp; INFLUENCER REPRESENTATION</span>
          <i>✦</i>
          <span>ONLINE BRAND SPONSORSHIPS</span>
          <i>✦</i>
          <span>ALL-NICHE ROSTER</span>
          <i>✦</i>
          <span>LIVE CONCERTS &amp; TOURING</span>
          <i>✦</i>
        </div>
      </div>

      {/* TWO SEPARATE SERVICES */}
      <section className="section wrap">
        <div className="section-head">
          <div>
            <h2>
              Two dedicated services.
              <br />
              <em>One entertainment house.</em>
            </h2>
          </div>
          <Link href="/services" className="text-link">
            Explore both services <span>→</span>
          </Link>
        </div>

        <div className="pillar-overview-grid">
          <article className="pillar-overview-card">
            <span className="tab-kicker">PRIMARY SERVICE 01</span>
            <h3>{PILLARS.talent.label}</h3>
            <p>{PILLARS.talent.subtitle}</p>
            <ul className="clean-list">
              <li>Online sponsorships, rate cards, usage rights &amp; ASCI compliance</li>
              <li>PR gatekeeping, content ops &amp; 30–60 day payout tracking</li>
              <li>Creators, actors, comedians, athletes, podcasters &amp; artists</li>
            </ul>
            <Link href="/services#talent" className="text-link">
              View Talent Management Scope <span>→</span>
            </Link>
          </article>

          <article className="pillar-overview-card">
            <span className="tab-kicker">SEPARATE SERVICE 02</span>
            <h3>{PILLARS.live.label}</h3>
            <p>{PILLARS.live.subtitle}</p>
            <ul className="clean-list">
              <li>Artist booking, campus pro-nights &amp; hospitality riders</li>
              <li>Concert sponsorships &amp; creator-led ticketing hype</li>
              <li>On-ground stage, sound &amp; production in Guwahati &amp; pan-India</li>
            </ul>
            <Link href="/services#live" className="text-link">
              View Concert Management Scope <span>→</span>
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
                Talent across every niche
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

      {/* PARTNERED BRANDS & TALENT PORTFOLIOS PREVIEW */}
      <section className="section wrap">
        <div className="section-head">
          <div>
            <h2>
              Partnered brands &amp;
              <br />
              <em>talent portfolios.</em>
            </h2>
          </div>
          <Link href="/work" className="text-link">
            Explore brands &amp; portfolios <span>→</span>
          </Link>
        </div>

        <div className="brands-grid" style={{ marginBottom: 42 }}>
          {PARTNERED_BRANDS.slice(0, 3).map((b) => (
            <article key={b.name} className="brand-partner-card">
              <span className="tab-kicker">{b.category}</span>
              <h3>{b.name}</h3>
              <p>{b.type}</p>
            </article>
          ))}
        </div>

        <div className="cases-grid">
          {TALENT_PORTFOLIOS.map((tp) => (
            <Link key={tp.id} href={`/work?portfolio=${tp.id}`} className="case-card">
              <div className="case-image">
                <img src={tp.image} alt={tp.title} loading="lazy" />
                <span className="case-tag">{tp.tag}</span>
              </div>
              <div className="case-body">
                <div className="case-metric">{tp.metricHighlight}</div>
                <h3>{tp.title}</h3>
                <p>{tp.subtitle}</p>
                <span className="text-link">View Portfolio →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
