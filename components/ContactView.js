"use client";

import { useEffect, useState } from "react";
import { BRAND } from "../lib/data";
import SmartInquiryForm from "./SmartInquiryForm";

export default function ContactView() {
  const [role, setRole] = useState("brand");
  const [talent, setTalent] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const r = params.get("role");
    const t = params.get("talent");
    if (r === "brand" || r === "promoter" || r === "talent") setRole(r);
    if (t) setTalent(t);
  }, []);

  return (
    <>
      <section className="inner-hero wrap">
        <h1>
          Book Talent.
          <br />
          <em>Partner With Us.</em>
        </h1>
        <p className="inner-sub">
          Select your role below so our Guwahati &amp; pan-India desk can respond with curated media kits, production budgets, or roster onboarding.
        </p>
      </section>

      <section className="section-tight wrap">
        <div className="inquiry-layout">
          <div className="inquiry-copy">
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
              <div>
                <span>HEADQUARTERS</span>
                <p>{BRAND.officeAddress}</p>
                <p className="muted-sm">Guwahati, Assam, India · Pan-India Operations</p>
              </div>
            </div>
          </div>

          <div className="inquiry-panel">
            <SmartInquiryForm
              initialRole={role}
              prefilledTalent={talent}
              onClearTalent={() => setTalent("")}
            />
          </div>
        </div>
      </section>

      <section className="section wrap contact-map-section">
        <div className="contact-map-head">
          <div>
            <h2>
              Visit Vani House in <em>Guwahati.</em>
            </h2>
            <p className="inner-sub" style={{ marginTop: 10 }}>
              {BRAND.officeAddress}
            </p>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=GS%20Road%2C%20Christian%20Basti%2C%20Guwahati%2C%20Assam%20781005"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-dark"
          >
            Open in Google Maps →
          </a>
        </div>
        <div className="contact-map-frame">
          <iframe
            title="Vani House Guwahati location map"
            src="https://maps.google.com/maps?q=GS%20Road%2C%20Christian%20Basti%2C%20Guwahati%2C%20Assam%20781005&t=&z=15&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}
