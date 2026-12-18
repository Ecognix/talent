"use client";

import { useEffect, useState } from "react";
import { BRAND } from "../lib/data";

const ROLES = [
  { id: "brand", label: "Brand / Marketer" },
  { id: "promoter", label: "Concert Promoter / College / Venue" },
  { id: "talent", label: "Creator / Artist / Celebrity" },
];

const PROMOTER_SERVICES = [
  "Artist Booking",
  "Full On-Ground Production",
  "Sponsorships",
  "Ticketing & Hype Engine",
];

const TALENT_NEEDS = [
  "Brand Deals",
  "360° Management",
  "Live Bookings",
];

export default function SmartInquiryForm({
  initialRole = "brand",
  prefilledTalent = "",
  onClearTalent,
  compact = false,
}) {
  const [role, setRole] = useState(initialRole);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");

  // Brand fields
  const [campaignGoal, setCampaignGoal] = useState("Product Launch & Awareness");
  const [budgetRange, setBudgetRange] = useState("₹2L – ₹5L");
  const [timeline, setTimeline] = useState("");
  const [preferredTalent, setPreferredTalent] = useState(prefilledTalent);

  // Promoter fields
  const [eventType, setEventType] = useState("Concert");
  const [eventDate, setEventDate] = useState("");
  const [cityVenue, setCityVenue] = useState("");
  const [capacity, setCapacity] = useState("1,000 – 3,000");
  const [promoterServices, setPromoterServices] = useState(["Artist Booking"]);

  // Talent fields
  const [platformLink, setPlatformLink] = useState("");
  const [followerCount, setFollowerCount] = useState("");
  const [talentCity, setTalentCity] = useState("");
  const [mgmtStatus, setMgmtStatus] = useState("Independent");
  const [talentNeed, setTalentNeed] = useState("360° Management");

  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {
    setRole(initialRole);
  }, [initialRole]);

  useEffect(() => {
    if (prefilledTalent) {
      setPreferredTalent(prefilledTalent);
    }
  }, [prefilledTalent]);

  function togglePromoterService(srv) {
    setPromoterServices((prev) =>
      prev.includes(srv) ? (prev.length > 1 ? prev.filter((s) => s !== srv) : prev) : [...prev, srv]
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!name.trim() || !contact.trim()) {
      setError("Please enter your name and email or phone number.");
      return;
    }

    if (role === "talent" && !platformLink.trim()) {
      setError("Please include your primary Instagram, YouTube, or Spotify link.");
      return;
    }

    const payload = {
      id: `VH-${Date.now().toString(36).toUpperCase()}`,
      role,
      name: name.trim(),
      contact: contact.trim(),
      createdAt: new Date().toISOString(),
      details:
        role === "brand"
          ? { campaignGoal, budgetRange, timeline, preferredTalent }
          : role === "promoter"
          ? { eventType, eventDate, cityVenue, capacity, promoterServices }
          : { platformLink, followerCount, talentCity, mgmtStatus, talentNeed },
      notes: notes.trim(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem("vani-house-inquiries") || "[]");
      localStorage.setItem("vani-house-inquiries", JSON.stringify([payload, ...existing]));
    } catch {
      // Ignore storage failures in private browsing
    }

    setSubmitted(payload);
  }

  function resetForm() {
    setSubmitted(null);
    setName("");
    setContact("");
    setNotes("");
    setTimeline("");
    setEventDate("");
    setCityVenue("");
    setPlatformLink("");
    setFollowerCount("");
    setTalentCity("");
    if (onClearTalent) onClearTalent();
  }

  if (submitted) {
    const whatsappText = encodeURIComponent(
      `Hi Vani House! Ref ${submitted.id} (${ROLES.find((r) => r.id === submitted.role)?.label}) — Name: ${submitted.name}, Contact: ${submitted.contact}.`
    );
    return (
      <div className="inquiry-success" role="status">
        <span className="success-badge">INQUIRY LOGGED · {submitted.id}</span>
        <h3>We&apos;ve received your brief.</h3>
        <p>
          Our {submitted.role === "talent" ? "Talent A&R" : "Partnerships & Bookings"} desk in Guwahati will review your submission and respond within 24 hours.
        </p>
        <div className="success-actions">
          <a
            href={`https://wa.me/${BRAND.whatsappNumber}?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Fast-Track on WhatsApp <span>→</span>
          </a>
          <button type="button" className="btn btn-ghost" onClick={resetForm}>
            Submit another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`smart-form ${compact ? "smart-form-compact" : ""}`}>
      <div className="form-header">
        <div>
          <h3>Start a conversation</h3>
          <p>Select your role to tailor the brief.</p>
        </div>
        <span className="form-sla">24h reply</span>
      </div>

      <div className="role-selector">
        <div className="role-pills" role="tablist" aria-label="Select your role">
          {ROLES.map((r) => (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={role === r.id}
              className={`role-pill ${role === r.id ? "active" : ""}`}
              onClick={() => {
                setRole(r.id);
                setError("");
              }}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="form-section-title">01 · Contact Information</div>

      <div className="form-grid">
        <label>
          <span>{role === "talent" ? "NAME / STAGE NAME *" : "YOUR NAME / ORGANIZATION *"}</span>
          <input
            type="text"
            required
            maxLength={90}
            placeholder={role === "brand" ? "e.g. Ananya · Vana Botanicals" : role === "promoter" ? "e.g. Rohit · IITG Alcheringa / Live Nation" : "e.g. Arjun Mahanta"}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label>
          <span>WORK EMAIL OR WHATSAPP NUMBER *</span>
          <input
            type="text"
            required
            maxLength={90}
            placeholder="e.g. name@company.com / +91 98..."
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />
        </label>

        <div className="full form-section-title" style={{ marginTop: 8 }}>
          02 · {role === "brand" ? "Campaign Brief" : role === "promoter" ? "Event & Production Specs" : "Profile & Representation"}
        </div>

        {role === "brand" && (
          <>
            <label>
              <span>CAMPAIGN GOAL</span>
              <select value={campaignGoal} onChange={(e) => setCampaignGoal(e.target.value)}>
                <option>Product Launch &amp; Awareness</option>
                <option>Pan-India D2C Conversion &amp; Whitelisting</option>
                <option>Influencer Sponsorship &amp; Event Activation</option>
                <option>Long-Term Brand Ambassador</option>
              </select>
            </label>
            <label>
              <span>BUDGET RANGE</span>
              <select value={budgetRange} onChange={(e) => setBudgetRange(e.target.value)}>
                <option>Under ₹2L</option>
                <option>₹2L – ₹5L</option>
                <option>₹5L – ₹15L</option>
                <option>₹15L+ (Multi-Creator / Title IP)</option>
              </select>
            </label>
            <label>
              <span>TIMELINE</span>
              <input
                type="text"
                placeholder="e.g. Next 3 weeks / Jan 2027"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
              />
            </label>
            <label>
              <span>PREFERRED TALENT / NICHE</span>
              <input
                type="text"
                placeholder="e.g. Lifestyle creators, Indie musicians, Guwahati"
                value={preferredTalent}
                onChange={(e) => setPreferredTalent(e.target.value)}
              />
            </label>
          </>
        )}

        {role === "promoter" && (
          <>
            <label>
              <span>EVENT TYPE</span>
              <select value={eventType} onChange={(e) => setEventType(e.target.value)}>
                <option>Concert</option>
                <option>College Fest</option>
                <option>Club Night</option>
                <option>Corporate</option>
              </select>
            </label>
            <label>
              <span>EVENT DATE</span>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
              />
            </label>
            <label>
              <span>CITY / VENUE</span>
              <input
                type="text"
                placeholder="e.g. Guwahati · Srimanta Sankardev Kalakshetra"
                value={cityVenue}
                onChange={(e) => setCityVenue(e.target.value)}
              />
            </label>
            <label>
              <span>EXPECTED CAPACITY</span>
              <select value={capacity} onChange={(e) => setCapacity(e.target.value)}>
                <option>Under 500 (Intimate / Club)</option>
                <option>500 – 1,000</option>
                <option>1,000 – 3,000</option>
                <option>3,000 – 10,000+</option>
              </select>
            </label>
            <div className="full">
              <span className="field-label">SERVICE NEEDED</span>
              <div className="check-chips">
                {PROMOTER_SERVICES.map((srv) => (
                  <button
                    key={srv}
                    type="button"
                    className={`check-chip ${promoterServices.includes(srv) ? "active" : ""}`}
                    onClick={() => togglePromoterService(srv)}
                  >
                    {promoterServices.includes(srv) ? "✓ " : "+ "}
                    {srv}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {role === "talent" && (
          <>
            <label className="full">
              <span>PRIMARY PLATFORM LINK(S) *</span>
              <input
                type="text"
                required
                placeholder="Instagram, YouTube, or Spotify artist profile URL"
                value={platformLink}
                onChange={(e) => setPlatformLink(e.target.value)}
              />
            </label>
            <label>
              <span>FOLLOWER / MONTHLY LISTENER COUNT</span>
              <input
                type="text"
                placeholder="e.g. 85K IG / 120K Spotify"
                value={followerCount}
                onChange={(e) => setFollowerCount(e.target.value)}
              />
            </label>
            <label>
              <span>CITY</span>
              <input
                type="text"
                placeholder="e.g. Guwahati / Mumbai / Delhi"
                value={talentCity}
                onChange={(e) => setTalentCity(e.target.value)}
              />
            </label>
            <label>
              <span>CURRENT MANAGEMENT STATUS</span>
              <select value={mgmtStatus} onChange={(e) => setMgmtStatus(e.target.value)}>
                <option>Independent</option>
                <option>Looking to Switch</option>
              </select>
            </label>
            <label>
              <span>WHAT HELP YOU NEED</span>
              <select value={talentNeed} onChange={(e) => setTalentNeed(e.target.value)}>
                {TALENT_NEEDS.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
          </>
        )}

        <label className="full">
          <span>ADDITIONAL BRIEF / CONTEXT</span>
          <textarea
            rows={3}
            maxLength={600}
            placeholder="Share deliverables, venue specs, artist preferences, or links..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </label>
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-full btn-submit">
          {role === "talent"
            ? "Submit Roster Application"
            : role === "promoter"
            ? "Request Lineup & Production Proposal"
            : "Request Media Kits & Talent Proposal"}{" "}
          <span>→</span>
        </button>
        <p className="form-footnote">
          Direct desk review · Zero spam · All briefs are kept confidential.
        </p>
      </div>
    </form>
  );
}
