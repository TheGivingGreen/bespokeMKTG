"use client";

import { Stage } from "./stage";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMenu } from "./use-menu";

const githubPagesBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const disciplines = [
  {
    number: "01",
    title: "Brand Direction",
    copy: "Positioning, identity, voice, visual systems, and the decisions that shape how your brand enters the world.",
  },
  {
    number: "02",
    title: "Marketing Strategy",
    copy: "Clear direction for what you should say, where you should say it, and what is actually worth spending money on.",
  },
  {
    number: "03",
    title: "Social & Content",
    copy: "A social presence that sounds, looks, and behaves like your brand instead of a content calendar anyone could have posted.",
  },
  {
    number: "04",
    title: "Campaigns & Experiences",
    copy: "Creative concepts, promotions, events, activations, and real-world moments designed to make people feel something.",
  },
  {
    number: "05",
    title: "Websites & Digital",
    copy: "Websites and digital touchpoints that bring the strategy, identity, voice, and customer experience together.",
  },
];

const projects = [
  {
    number: "01",
    name: "The Giving Green",
    category: "Brand / Experience / Digital / Community",
    copy: "A charity golf event built into a complete brand, merchandise platform, digital experience, and growing community.",
    className: "giving-green",
    mark: "FORE GOOD",
    shot: "giving-green",
    page: "thegivinggreen.org/pro-shop",
    url: "https://thegivinggreen.org",
    urlLabel: "thegivinggreen.org",
  },
  {
    number: "02",
    name: "Chef Mike Johnson",
    category: "Personal Brand / Website",
    copy: "A personal brand and website for the St. Louis pitmaster behind Sugarfire Smoke House and Hi-Pointe Drive-In.",
    className: "chef-mike",
    mark: "PITMASTER",
    shot: "chef-mike",
    page: "chefmikejohnson.com",
    url: "https://chefmikejohnson.com",
    urlLabel: "chefmikejohnson.com",
  },
  {
    number: "03",
    name: "Caviar Louie",
    category: "Brand / Website / Search",
    copy: "St. Louis' first premier mobile caviar cart, launched with a complete website, seven occasion pages and a brand identity kit.",
    className: "caviar",
    mark: "WE COME TO YOU",
    shot: "caviar",
    page: "caviarlouie.com",
    url: "https://caviarlouie.com",
    urlLabel: "caviarlouie.com",
  },
  {
    number: "04",
    name: "Cornerstone Construction",
    category: "Identity / Digital / Market Presence",
    copy: "A construction company shaped into a cohesive identity across its website, social presence, business materials, and market presentation.",
    className: "cornerstone",
    mark: "FOUNDATION",
    shot: "cornerstone",
    page: "cornerstone.construction",
    url: "https://cornerstone.construction",
    urlLabel: "cornerstone.construction",
  },
  {
    number: "05",
    name: "Promotional Director",
    category: "Promotion / Activation / Participation",
    copy: "Building promotions, events, environments, and customer experiences that move people from attention to participation.",
    className: "promo-director",
    mark: "MAKE A SCENE.",
    href: "/promotional-director/",
    linkLabel: "See the Promotional Director",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useMenu(menuOpen, closeMenu);
  const scene = useRef<HTMLElement>(null);
  useEffect(() => {
    // Make a Scene: one gentle arrow nudge the first time the card is mostly on screen.
    const el = scene.current;
    if (!el || !window.IntersectionObserver) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= 0.6) { el.classList.add("nudge"); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    // Case studies: the captures scroll with the page. Where the browser supports scroll timelines
    // (and motion is allowed), CSS drives this on the compositor so it never lags the page. Otherwise
    // JavaScript sets --p on scroll. The magenta bar is a real slider; dragging it (or, with a mouse,
    // the picture) takes over that card until it leaves the screen.
    const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
    const motionOK = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cssDriven = motionOK && typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()");
    const cases = [...document.querySelectorAll<HTMLElement>(".case")];
    const imgs = [...document.querySelectorAll<HTMLImageElement>(".case-scroll")];
    const manual = new Set<HTMLElement>();
    const measure = (img: HTMLImageElement) => {
      const box = img.parentElement;
      if (!box || !img.complete || !img.naturalWidth) return;
      const h = img.getBoundingClientRect().height;
      const thumb = Math.max(8, Math.min(100, (box.clientHeight / h) * 100));
      box.style.setProperty("--travel", `${Math.max(0, h - box.clientHeight)}px`);
      box.style.setProperty("--thumb", `${thumb}%`);
      box.style.setProperty("--thumb-move", `${(100 / thumb - 1) * 100}%`);
    };
    // Same window as the CSS animation-range (cover 5% to cover 95%).
    const pageProgress = (c: HTMLElement) => {
      const r = c.querySelector(".case-visual")!.getBoundingClientRect();
      return clamp01(((innerHeight - r.top) / (innerHeight + r.height) - 0.05) / 0.9);
    };
    const report = (c: HTMLElement, p: number) => {
      const bar = c.querySelector(".case-bar");
      if (!bar) return;
      const pct = Math.round(p * 100);
      bar.setAttribute("aria-valuenow", String(pct));
      bar.setAttribute("aria-valuetext", pct === 0 ? "Top of the page" : pct === 100 ? "Bottom of the page" : `${pct}% down the page`);
    };
    const setP = (c: HTMLElement, p: number) => { c.style.setProperty("--p", String(p)); report(c, p); };
    const takeOver = (c: HTMLElement) => {
      if (manual.has(c)) return;
      manual.add(c);
      c.classList.add("js-p");
      setP(c, motionOK ? pageProgress(c) : Number(c.style.getPropertyValue("--p") || 0));
    };
    if (!cssDriven) cases.forEach((c) => { c.classList.add("js-p"); setP(c, motionOK ? pageProgress(c) : 0); });
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        cases.forEach((c) => {
          if (manual.has(c)) return;
          if (!motionOK) return;
          const p = pageProgress(c);
          if (cssDriven) report(c, p); else setP(c, p);
        });
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    // Leaving the screen hands the card back to page scrolling.
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      const c = e.target.closest<HTMLElement>(".case");
      if (!c || e.isIntersecting || !manual.has(c) || !motionOK) return;
      manual.delete(c);
      if (cssDriven) c.classList.remove("js-p");
    }), { threshold: 0 });
    const cleanups: (() => void)[] = [];
    cases.forEach((c) => {
      const visual = c.querySelector<HTMLElement>(".case-visual");
      const bar = c.querySelector<HTMLElement>(".case-bar");
      if (visual) io.observe(visual);
      if (!bar) return;
      const fromPointer = (y: number) => {
        const r = bar.getBoundingClientRect();
        const thumb = (parseFloat(getComputedStyle(bar.parentElement!).getPropertyValue("--thumb")) || 20) / 100 * r.height;
        return clamp01((y - r.top - thumb / 2) / Math.max(1, r.height - thumb));
      };
      const barDown = (e: PointerEvent) => {
        e.preventDefault(); e.stopPropagation(); takeOver(c); bar.setPointerCapture(e.pointerId);
        c.classList.add("dragging"); setP(c, fromPointer(e.clientY));
      };
      const barMove = (e: PointerEvent) => { if (bar.hasPointerCapture(e.pointerId)) setP(c, fromPointer(e.clientY)); };
      const barUp = (e: PointerEvent) => { if (bar.hasPointerCapture(e.pointerId)) bar.releasePointerCapture(e.pointerId); c.classList.remove("dragging"); };
      const key = (e: KeyboardEvent) => {
        const now = Number(c.style.getPropertyValue("--p") || pageProgress(c));
        const steps: Record<string, number> = { ArrowDown: 0.05, ArrowRight: 0.05, ArrowUp: -0.05, ArrowLeft: -0.05, PageDown: 0.2, PageUp: -0.2 };
        let p: number | null = null;
        if (e.key in steps) p = now + steps[e.key];
        if (e.key === "Home") p = 0;
        if (e.key === "End") p = 1;
        if (p === null) return;
        e.preventDefault(); takeOver(c); setP(c, clamp01(p));
      };
      bar.addEventListener("pointerdown", barDown);
      bar.addEventListener("pointermove", barMove);
      bar.addEventListener("pointerup", barUp);
      bar.addEventListener("pointercancel", barUp);
      bar.addEventListener("keydown", key);
      // With a mouse, the pictures themselves can be dragged (touch keeps normal page scrolling).
      const frames = [...c.querySelectorAll<HTMLElement>(".case-desk, .case-phone")];
      frames.forEach((f) => {
        let start = 0, startP = 0, travel = 1, active = false;
        const down = (e: PointerEvent) => {
          if (e.pointerType !== "mouse" || e.button !== 0 || (e.target as HTMLElement).closest(".case-bar")) return;
          e.preventDefault(); takeOver(c); active = true; f.setPointerCapture(e.pointerId); c.classList.add("dragging");
          start = e.clientY; startP = Number(c.style.getPropertyValue("--p") || 0);
          travel = parseFloat(getComputedStyle(f).getPropertyValue("--travel")) || 1;
        };
        const move = (e: PointerEvent) => { if (active) setP(c, clamp01(startP - (e.clientY - start) / travel)); };
        const up = () => { active = false; c.classList.remove("dragging"); };
        f.addEventListener("pointerdown", down); f.addEventListener("pointermove", move);
        f.addEventListener("pointerup", up); f.addEventListener("pointercancel", up);
        cleanups.push(() => { f.removeEventListener("pointerdown", down); f.removeEventListener("pointermove", move); f.removeEventListener("pointerup", up); f.removeEventListener("pointercancel", up); });
      });
      cleanups.push(() => { bar.removeEventListener("pointerdown", barDown); bar.removeEventListener("pointermove", barMove); bar.removeEventListener("pointerup", barUp); bar.removeEventListener("pointercancel", barUp); bar.removeEventListener("keydown", key); });
    });
    const onLoad = (e: Event) => measure(e.target as HTMLImageElement);
    imgs.forEach((img) => { img.addEventListener("load", onLoad); measure(img); });
    const ro = new ResizeObserver(() => { imgs.forEach(measure); onScroll(); });
    cases.forEach((c) => ro.observe(c));
    return () => {
      removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); io.disconnect(); ro.disconnect();
      imgs.forEach((img) => img.removeEventListener("load", onLoad)); cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <main>
      <Stage />
      <div className="opening">
      <section className="hero" id="top">
        <header className="site-header">
          <a className="wordmark" href="#top" aria-label="bespoke MKTG home">
            <span>bespoke</span> <strong>MKTG</strong>
          </a>

          <button
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? "Close" : "Menu"}
            <span className="ui-arrow ui-arrow-diagonal" aria-hidden="true" />
          </button>

          <nav id="site-nav" className={menuOpen ? "site-nav is-open" : "site-nav"}>
            <a href={`${githubPagesBasePath}/promotional-director/`} onClick={() => setMenuOpen(false)}>Promotional Director</a>
            <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
            <a href="#approach" onClick={() => setMenuOpen(false)}>Approach</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <span className="nav-plus" aria-hidden="true">+</span>
          </nav>
        </header>

        <a
          className="home-offer-link"
          href={`${githubPagesBasePath}/promotional-director/`}
        >
          Run a bar, club or restaurant? Meet your Promotional Director.
          <span className="ui-arrow ui-arrow-horizontal" aria-hidden="true" />
        </a>

        <p className="hero-rail">Independent creative agency / 2027</p>
        <span className="hero-cross hero-cross-left" aria-hidden="true">+</span>
        <span className="hero-cross hero-cross-top" aria-hidden="true">+</span>

        <a className="skip-film" href="#approach">Skip motion</a>
        <div className="hero-grid">
          <h1>
            <span>Nothing about your</span>
            <span>brand gets recycled.</span>
          </h1>

          <div className="hero-copy">
            <p>
              <span>More than 30 years of experiential</span>
              <span>marketing and hospitality experience,</span>
              <span>focused directly on your brand.</span>
            </p>
            <a className="hero-cta" href="#approach">
              See how we work
              <span className="ui-arrow ui-arrow-horizontal" aria-hidden="true" />
            </a>
          </div>
        </div>

        <canvas className="walk" aria-hidden="true" />
        <div className="hero-art" aria-hidden="true">
          <img src={`${githubPagesBasePath}/bespoke-sheep-lineup-transparent.webp`} alt="" />
        </div>

        <span className="hero-corner" aria-hidden="true">⌟</span>
      </section>

      <section className="eyes-section" id="approach" tabIndex={-1}>
        <p className="eyes-eyebrow">
          <span>Senior direction.</span>
          <strong>Direct access.</strong>
        </p>

        <div className="eyes-layout">
          <div className="eyes-pin">
            <div className="eyes-stage">
              <h2>
                You get my
                <br />
                eyes on
                <br />
                everything.
              </h2>

              <figure className="room-beat">
                <img src={`${githubPagesBasePath}/club/blue-room-full.jpg`} srcSet={`${githubPagesBasePath}/club/blue-room.jpg 1200w, ${githubPagesBasePath}/club/blue-room-full.jpg 2560w`} sizes="100vw" alt="Hands above a crowded dance floor under blue spotlights" />
              </figure>
            </div>
          </div>
          <div className="eyes-copy">
            <p>
              Most businesses can find people to make things. What they are
              missing is someone experienced enough to see the whole picture
              and keep every part moving in the same direction.
            </p>
            <p>
              That is where I come in. I oversee the brand, the voice, the
              creative, the social presence, and the marketing behind it. You
              get senior judgment and creative direction applied
              directly to your business, without having to build an entire
              marketing department to get it.
            </p>
          </div>
        </div>
      </section>

      </div>
      <section className="services-section" id="services">
        <div className="section-label light">
          <span>02 / What we do</span>
          <span>Connected by one point of view</span>
        </div>

        <div className="services-intro">
          <h2>IT ALL HAS TO<br />FEEL LIKE YOU.</h2>
          <div className="services-manifesto">
            <div className="services-drumbeat">
              <p>Brand direction. Feels like you.</p>
              <p>Marketing strategy. Feels like you.</p>
              <p>Social &amp; content. Feels like you.</p>
              <p>Campaigns &amp; experiences. Feels like you.</p>
              <p>Websites &amp; digital. Feels like you.</p>
            </div>
            <div className="services-declarations">
              <p className="services-thesis">The brand is yours. It should sound like it.</p>
              <p className="services-thesis">Where you spend says who you are. It should say you.</p>
            </div>
          </div>
        </div>

        <div className="discipline-list">
          {disciplines.map((discipline) => (
            <article className="discipline" key={discipline.number}>
              <span className="discipline-number">{discipline.number}</span>
              <h3>{discipline.title}</h3>
              <p>{discipline.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="scene-section" aria-label="Promotional Director">
        <div className="projects">
          {projects.filter((project) => project.href).map((project) => (
            <article className={`project ${project.className}`} key={project.number} ref={scene}>
              <a className="project-card-link" href={`${githubPagesBasePath}${project.href}`} aria-label="Make a scene: see the Promotional Director">
                <div className="project-visual promo-card">
                  <div className="promo-card-top">
                    <span>{project.name}</span>
                    <i aria-hidden="true" />
                  </div>
                  <p className="promo-card-line">
                    Make a
                    <br />
                    scene.
                  </p>
                  <img
                    className="promo-card-sheep"
                    src={`${githubPagesBasePath}/work/black-sheep-shades.jpg`}
                    alt=""
                    loading="lazy"
                  />
                  <div className="promo-card-bottom" aria-hidden="true">
                    <i />
                    <span className="scene-go">
                      <svg viewBox="0 0 24 24" focusable="false">
                        <path d="M3.5 12h16M13 5.5l6.5 6.5-6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
                      </svg>
                    </span>
                  </div>
                </div>
                <div className="project-meta">
                  <div>
                    <span>Service</span>
                    <h3>{project.name}</h3>
                  </div>
                  <div>
                    <span>{project.category}</span>
                    <p>{project.copy}</p>
                    <span className="project-link">
                      {project.linkLabel}
                      <span className="ui-arrow ui-arrow-horizontal" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>
      <section className="work-section" id="work">
        <div className="section-label">
          <span>03 / Selected work</span>
          <span>Different answers by design</span>
        </div>

        <div className="work-intro">
          <h2>The work<br />speaks bespoke.</h2>
          <p>
            Different industries. Different challenges. Different answers.
            Every project begins with the business in front of us, then becomes
            something only that business could own.
          </p>
        </div>

        <div className="projects">
          {projects.filter((project) => !project.href).map((project) => (
            <article className={`project case ${project.className}`} key={project.number}>
              <p className="case-live" aria-hidden="true"><i />Live site<span>{project.page}</span></p>
              <div className="case-visual">
                <div className="case-desk">
                  <div
                    className="case-bar"
                    role="slider"
                    tabIndex={0}
                    aria-label={`Scroll through the ${project.name} website`}
                    aria-orientation="vertical"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={0}
                    aria-valuetext="Top of the page"
                  >
                    <b />
                  </div>
                  <img className="case-scroll" src={`${githubPagesBasePath}/work/scroll/${project.shot}-desktop.webp`} srcSet={`${githubPagesBasePath}/work/scroll/${project.shot}-desktop-1080.webp 1080w, ${githubPagesBasePath}/work/scroll/${project.shot}-desktop.webp 2160w`} sizes="(max-width: 800px) 92vw, 74vw" alt="" loading="lazy" decoding="async" draggable={false} />
                </div>
                <div className="case-phone">
                  <img className="case-scroll" src={`${githubPagesBasePath}/work/scroll/${project.shot}-phone.webp`} alt="" loading="lazy" decoding="async" draggable={false} />
                </div>
              </div>
              <div className="project-meta">
                <div>
                  <span>{project.number} / Case study</span>
                  <h3>{project.name}</h3>
                </div>
                <div>
                  <span>{project.category}</span>
                  <p>{project.copy}</p>
                  {project.url ? (
                    <a
                      className="project-link"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.urlLabel}
                      <span className="ui-arrow ui-arrow-diagonal" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>

        <h3 className="work-close">
          The medium changes.
          <br />
          <span>The standard doesn&apos;t.</span>
        </h3>
      </section>

      <section className="system-section" id="system">
        <div className="section-label light">
          <span>04 / How we work</span>
          <span>Original without improvising</span>
        </div>

        <div className="system-head">
          <p className="eyebrow">The bespoke design operating system™</p>
          <h2>
            No templates.
            <br />
            <span>No guesswork.</span>
          </h2>
        </div>

        <div className="system-grid">
          <article>
            <span>01</span>
            <h3>See the whole picture</h3>
            <p>
              Before a single pixel gets touched, we run a deep brand
              discovery. The business, the audience, the competitors, the
              decisions already in play. The work starts with a 60-question
              process built specifically for you. Not a template. Not a form.
              A system designed to surface what makes you actually different.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>
              Own
              <br />
              Your answer
            </h3>
            <p>
              Everything that comes out of discovery gets reconciled into a
              single canonical document. Your brand voice, your rules, your
              vocabulary, what you never say, and who you are always talking
              to. This is the operating system. Every decision from here lives
              inside it.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Build it as one system</h3>
            <p>
              Identity, website, copy, content, campaigns. Built together so
              they behave like one brand. Not handed off to separate vendors
              who have never spoken to each other. One creative mind on all of
              it, start to finish.
            </p>
          </article>
          <article>
            <span>04</span>
            <h3>Keep my eyes on it</h3>
            <p>
              The relationship does not end at launch. The brand intelligence
              we built together becomes the engine for everything that comes
              next. Content, campaigns, new channels, new products. The system
              keeps working because the foundation was built to last.
            </p>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-sheep" aria-hidden="true">
          <div className="solo"><img src={`${githubPagesBasePath}/sheep/black-sheep.webp`} alt="" loading="lazy" decoding="async" /></div>
        </div>
        <div className="contact-content">
          <span className="contact-label">05 / Your move</span>
          <h2>
            <span>You didn&apos;t</span>
            <span>build all this</span>
            <span>to feel like</span>
            <em>everyone else.</em>
          </h2>
          <p className="contact-support">
            <span>You already know something isn&apos;t working.</span>
            <span>That&apos;s why you&apos;re here.</span>
          </p>
          <a href="mailto:ozzie@bespoke-mktg.com">
            Start a conversation
            <span className="ui-arrow ui-arrow-diagonal" aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer>
        <a className="wordmark footer-mark" href="#top">
          <span>bespoke</span> MKTG
        </a>
        <div>
          <span>Strategy / Creative Direction / Experience</span>
          <span>bespoke-mktg.com</span>
        </div>
        <a href="#top">
          Back to top
          <span className="ui-arrow ui-arrow-up" aria-hidden="true" />
        </a>
      </footer>
    </main>
  );
}
