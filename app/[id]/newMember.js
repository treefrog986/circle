"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createMembership } from "../api/set";

export default function NewMember({ invite_id }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim() || !number.trim()) {
      setError("Please enter your name and phone number.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await createMembership(name.trim(), number.trim(), invite_id);
      router.refresh();
    } catch {
      setError("We couldn’t add you to the circle. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <Link className="brand" href="/" aria-label="Circle home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M7.5 12.2a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0Z" stroke="currentColor" strokeWidth="1.8" />
              <path d="M12 7.7V3.5M12 20.5v-4.2M7.5 12.2H3.3M20.7 12.2h-4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </span>
          <span className="brand-name">Circle</span>
        </Link>
      </header>

      <section className="page-center form-page">
        <div className="form-card">
          <aside className="form-aside">
            <h2>You’re invited to join the circle.</h2>
            <ol className="step-list">
              <li><span className="step-number">1</span>Add your details</li>
              <li><span className="step-number">2</span>Connect with the group</li>
            </ol>
          </aside>

          <form className="form-main" onSubmit={handleSubmit}>
            <div className="form-heading">
              <p className="eyebrow">Group invitation</p>
              <h1>Join the group</h1>
              <p>Enter the details you’d like to share with the circle.</p>
            </div>

            <div className="form-stack">
              <div className="field">
                <label htmlFor="member-name">Your name</label>
                <input id="member-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Alex Morgan" autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="member-phone">Phone number</label>
                <input id="member-phone" value={number} onChange={(event) => setNumber(event.target.value)} placeholder="(555) 123-4567" inputMode="tel" autoComplete="tel" />
              </div>

              {error && <div className="error-text" role="alert">{error}</div>}

              <button className="primary-button" type="submit" disabled={submitting}>
                {submitting ? "Joining…" : "Join circle"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}