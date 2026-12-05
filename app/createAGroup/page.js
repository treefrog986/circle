"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createGroup } from "../api/set";

export default function CreateAGroup() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [personName, setPersonName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim() || !personName.trim() || !phoneNumber.trim()) {
      setError("Please complete all three fields.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const url = await createGroup(name.trim(), personName.trim(), phoneNumber.trim());
      router.push(`/${url[0].invite}`);
    } catch {
      setError("We couldn’t create the group. Please try again.");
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
            <h2>A shared circle starts here.</h2>
            <ol className="step-list">
              <li><span className="step-number">1</span>Name your group</li>
              <li><span className="step-number">2</span>Add yourself</li>
              <li><span className="step-number">3</span>Invite your people</li>
            </ol>
          </aside>

          <form className="form-main" onSubmit={handleSubmit}>
            <div className="form-heading">
              <p className="eyebrow">New circle</p>
              <h1>Create a group</h1>
              <p>Set up your group and add the first member.</p>
            </div>

            <div className="form-stack">
              <div className="field">
                <label htmlFor="group-name">Group name</label>
                <input id="group-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Weekend crew" autoComplete="organization" />
              </div>
              <div className="field">
                <label htmlFor="your-name">Your name</label>
                <input id="your-name" value={personName} onChange={(event) => setPersonName(event.target.value)} placeholder="Alex Morgan" autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone number</label>
                <input id="phone" value={phoneNumber} onChange={(event) => setPhoneNumber(event.target.value)} placeholder="(555) 123-4567" inputMode="tel" autoComplete="tel" />
              </div>

              {error && <div className="error-text" role="alert">{error}</div>}

              <div className="form-actions">
                <Link className="back-link" href="/">Cancel</Link>
                <button className="primary-button" type="submit" disabled={submitting}>
                  {submitting ? "Creating…" : "Create group"}
                  {!submitting && (
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}