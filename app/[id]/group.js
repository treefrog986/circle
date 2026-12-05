"use client";

import Link from "next/link";
import { useState } from "react";
import { addUser } from "../api/set";

export default function Group({ group }) {
  const [copied, setCopied] = useState(false);
  const [copying, setCopying] = useState(false);

  async function inviteMember() {
    setCopying(true);
    try {
      const url = await addUser(group[0].group_id);
      const inviteUrl = `${process.env.NEXT_PUBLIC_URL || window.location.origin}/${url[0].invite}`;
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } finally {
      setCopying(false);
    }
  }

  function downloadVCard(person) {
    const name = person.name?.trim() || "Circle member";
    const phone = person.number?.trim() || "";

    const escapedName = name
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");

    const escapedPhone = phone.replace(/[^+0-9]/g, "");
    const safeFilename = name
      .replace(/[^a-z0-9]/gi, "-")
      .replace(/-+/g, "-")
      .replace(/(^-|-$)/g, "") || "contact";

    const vCard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${escapedName}`,
      `N:${escapedName};;;;`,
      ...(escapedPhone ? [`TEL;TYPE=CELL:${escapedPhone}`] : []),
      "END:VCARD",
    ].join("\r\n");

    const blob = new Blob([vCard], { type: "text/vcard;charset=utf-8" });
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = `${safeFilename}.vcf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(downloadUrl);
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

      <section className="page-center group-page">
        <div className="group-card">
          <div className="group-heading">
            <div>
              <p className="eyebrow">Your circle</p>
              <h1>Members</h1>
            </div>
            <div className="member-count">
              <span><strong>{group.length}</strong> people</span>
            </div>
          </div>

          <div className="member-list">
            {group.map((person, index) => (
              <div className="member-row" key={`${person.number}-${index}`}>
                <div className="member-avatar" aria-hidden="true">
                  {person.name?.charAt(0).toUpperCase() || "?"}
                </div>
                <div className="member-info">
                  <strong>{person.name}</strong>
                  <a href={`tel:${person.number}`}>{person.number}</a>
                </div>
                <div className="member-actions">
                  {index === 0 && <span className="member-tag">Organizer</span>}
                  <button
                    className="contact-button"
                    type="button"
                    onClick={() => downloadVCard(person)}
                    aria-label={`Add ${person.name} to contacts`}
                    title="Add to contacts"
                  >
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>Add contact</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="group-actions">
            <Link className="secondary-button" href="/">Home</Link>
            <button className="primary-button" type="button" onClick={inviteMember} disabled={copying}>
              {copied ? "Invite link copied" : copying ? "Creating link…" : "Invite a person"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}