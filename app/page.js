"use client"
import Image from "next/image";
import Button from '@mui/material/Button';
import { createGroup } from "./api/set";
import Link from "next/link";

function Brand({ withName = true }) {
  return (
    <Link className="brand" href="/" aria-label="Circle home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M7.5 12.2a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 7.7V3.5M12 20.5v-4.2M7.5 12.2H3.3M20.7 12.2h-4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </span>
      {withName && <span className="brand-name">Circle</span>}
    </Link>
  );
}

export default function Home() {
  return (
    <main className="app-shell">
      <header className="topbar">
        <Brand />
      </header>

      <section className="page-center">
        <div className="hero">
          <div>
            <p className="eyebrow">Made for the people in your life</p>
            <h1>Plans are better in a <span>circle.</span></h1>
            <p className="hero-copy">
              Create a group, share a link, and keep everyone’s number together in one simple place.
            </p>
            <Link className="primary-link" href="/createAGroup">
              Create a group
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          <div className="hero-art" aria-label="Illustration of a group chat">
            <div className="phone-shell">
              <div className="phone-screen">
                <div className="phone-speaker" />
                <div className="chat-title">Weekend crew</div>
                <div className="chat-row">
                  <div className="chat-avatar" />
                  <div className="chat-bubble">The cabin is booked for Saturday!</div>
                </div>
                <div className="chat-row right">
                  <div className="chat-bubble">Perfect. I’ll bring dinner.</div>
                </div>
                <div className="chat-row">
                  <div className="chat-avatar" />
                  <div className="chat-bubble">Can’t wait ✨</div>
                </div>
              </div>
            </div>
            <div className="orbit-card">
              <strong>8 people</strong>
              <span>Ready for the weekend</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
