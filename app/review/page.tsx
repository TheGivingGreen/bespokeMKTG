"use client";

import "./review.css";
import { useEffect, useRef, useState } from "react";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Approved copy only. The Websites & Digital row is the prototype because it is the one
// service with verified related work on the site (the four case studies).
const websites = {
  number: "05",
  title: "Websites & Digital",
  copy: "Websites and digital touchpoints that bring the strategy, identity, voice, and customer experience together.",
  work: [
    { name: "The Giving Green", url: "https://thegivinggreen.org" },
    { name: "Chef Mike Johnson", url: "https://chefmikejohnson.com" },
    { name: "Caviar Louie", url: "https://caviarlouie.com" },
    { name: "Cornerstone Construction", url: "https://cornerstone.construction" },
  ],
};

function AccordionRow({ id, startOpen }: { id: string; startOpen: boolean }) {
  const [open, setOpen] = useState(startOpen);
  return (
    <article className="discipline acc" data-open={open || undefined}>
      <h3 className="acc-h">
        <button
          type="button"
          className="acc-btn"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="discipline-number">{websites.number}</span>
          <span className="acc-title">{websites.title}</span>
          <span className="acc-copy">{websites.copy}</span>
          <span className="acc-icon" aria-hidden="true" />
        </button>
      </h3>
      <div className="acc-panel" id={`${id}-panel`} role="region" aria-labelledby={`${id}-button`} hidden={!open}>
        <div className="acc-body">
          <span className="acc-label">Related work</span>
          <ul>
            {websites.work.map((w) => (
              <li key={w.name}>
                <a href={w.url} target="_blank" rel="noopener noreferrer">
                  {w.name}
                  <span className="ui-arrow ui-arrow-diagonal" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

function StaticRow() {
  return (
    <article className="discipline rv-static">
      <span className="discipline-number">{websites.number}</span>
      <h3>{websites.title}</h3>
      <p>{websites.copy}</p>
    </article>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M3.5 12h16M13 5.5l6.5 6.5-6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}

function SceneCard({ variant, corner }: { variant: "a" | "b"; corner: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    // One gentle nudge the first time the card is mostly on screen. CSS skips it for reduced motion.
    const el = ref.current;
    if (!el || !window.IntersectionObserver) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= 0.6) { el.classList.add("nudge"); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <article ref={ref} className={`project promo-director scene-${variant}${corner ? "" : " no-corner"}`}>
      <a className="project-card-link" href={`${base}/promotional-director/`} aria-label="Make a scene: see the Promotional Director">
        <div className="project-visual promo-card">
          <div className="promo-card-top">
            {variant === "a" ? <span>Promotional Director</span> : null}
            <i aria-hidden="true" />
          </div>
          <p className="promo-card-line">
            Make a
            <br />
            scene.
          </p>
          <img className="promo-card-sheep" src={`${base}/work/black-sheep-shades.jpg`} alt="" loading="lazy" />
          {corner ? <span className="promo-card-corner" aria-hidden="true" /> : null}
          <div className="promo-card-bottom" aria-hidden="true">
            <i />
            {variant === "b" ? <span className="scene-label">Promotional Director</span> : null}
            <span className="scene-go"><Arrow /></span>
          </div>
        </div>
        <div className="project-meta">
          <div>
            <span>05 / Service</span>
            <h3>Promotional Director</h3>
          </div>
          <div>
            <span>Promotion / Activation / Participation</span>
            <p>Thirty-plus years of building promotions, events, environments, and customer experiences that move people from attention to participation.</p>
            <span className="project-link">
              See the Promotional Director
              <span className="ui-arrow ui-arrow-horizontal" aria-hidden="true" />
            </span>
          </div>
        </div>
      </a>
    </article>
  );
}

export default function Review() {
  return (
    <main className="rv">
      <header className="rv-head">
        <p>Review only. Not linked from the site and not indexed.</p>
        <h1>Services and Make a Scene options</h1>
        <p>Every option below uses the live site&apos;s styles and approved copy. Nothing here is on the homepage yet.</p>
      </header>

      <section className="services-section rv-services">
        <div className="rv-note">
          <h2>Services, option A: accordion (proposed)</h2>
          <p>A thin outlined plus at the right turns to an × in magenta when open. The whole row is a real heading button with aria-expanded, keyboard activation and a visible focus ring. Hover keeps the cream fill.</p>
          <p className="rv-flag">Content gap: only Websites &amp; Digital has verified related work (the four case studies). The other four services have no verified extra content, so an accordion would open onto nothing until you supply real deliverables or work for them.</p>
        </div>
        <p className="rv-tag">Closed</p>
        <div className="discipline-list"><AccordionRow id="acc-closed" startOpen={false} /></div>
        <p className="rv-tag">Open</p>
        <div className="discipline-list"><AccordionRow id="acc-open" startOpen={true} /></div>

        <div className="rv-note">
          <h2>Services, option C: no control</h2>
          <p>If no extra content or destination exists, the arrow and the hover cue come off, so nothing suggests a click. Option B (a full-row link with an arrow in a 56px circle) needs a real destination for each service, and none exists today, so it is not shown.</p>
        </div>
        <div className="discipline-list"><StaticRow /></div>
      </section>

      <section className="work-section rv-work">
        <div className="rv-note rv-note-dark">
          <h2>Make a Scene, option A: 72px magenta circle</h2>
          <p>Solid magenta circle with a heavy black arrow at the end of the rule. The arrow shifts on hover or keyboard focus and nudges once when the card first comes into view. The whole card stays one link.</p>
        </div>
        <p className="rv-tag rv-tag-dark">A, with the magenta corner</p>
        <div className="projects"><SceneCard variant="a" corner={true} /></div>
        <p className="rv-tag rv-tag-dark">A, corner removed</p>
        <div className="projects"><SceneCard variant="a" corner={false} /></div>

        <div className="rv-note rv-note-dark">
          <h2>Make a Scene, option B: smaller circle with the label</h2>
          <p>The existing Promotional Director label moves from the top rule to sit beside a smaller circle, so the words and the control read as one destination.</p>
        </div>
        <p className="rv-tag rv-tag-dark">B, with the magenta corner</p>
        <div className="projects"><SceneCard variant="b" corner={true} /></div>
        <p className="rv-tag rv-tag-dark">B, corner removed</p>
        <div className="projects"><SceneCard variant="b" corner={false} /></div>
      </section>
    </main>
  );
}
