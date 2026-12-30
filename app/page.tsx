"use client";

import { Stage } from "./stage";
import { useEffect, useRef, useState } from "react";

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
    copy: "St. Louis' first premier mobile caviar cart, launched with a complete website, seven occasion pages, a brand identity kit, and search built for AI answers.",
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
    copy: "Thirty-plus years of building promotions, events, environments, and customer experiences that move people from attention to participation.",
    className: "promo-director",
    mark: "MAKE A SCENE.",
    href: "/promotional-director/",
    linkLabel: "See the Promotional Director",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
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
    // Case studies: each capture glides down its real page while the card is on screen.
    const cases = [...document.querySelectorAll<HTMLElement>(".case")];
    const imgs = [...document.querySelectorAll<HTMLImageElement>(".case-scroll")];
    const measure = (img: HTMLImageElement) => {
      const box = img.parentElement;
      if (!box || !img.complete || !img.naturalWidth) return;
      const travel = Math.max(0, img.getBoundingClientRect().height - box.clientHeight);
      const h = img.getBoundingClientRect().height;
      const thumb = Math.max(8, Math.min(100, (box.clientHeight / h) * 100));
      box.style.setProperty("--travel", `${travel}px`);
      box.style.setProperty("--dur", `${Math.min(46, Math.max(10, travel / 85))}s`);
      box.style.setProperty("--thumb", `${thumb}%`);
      box.style.setProperty("--thumb-move", `${(100 / thumb - 1) * 100}%`);
    };
    const onLoad = (e: Event) => measure(e.target as HTMLImageElement);
    imgs.forEach((img) => { img.addEventListener("load", onLoad); measure(img); });
    const ro = new ResizeObserver(() => imgs.forEach(measure));
    cases.forEach((c) => ro.observe(c));
    // Start as soon as the picture itself is a little on screen, not the whole card.
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.closest(".case")?.classList.toggle("playing", e.isIntersecting));
    }, { threshold: 0.12 });
    cases.forEach((c) => { const v = c.querySelector(".case-visual"); if (v) io.observe(v); });
    return () => { io.disconnect(); ro.disconnect(); imgs.forEach((img) => img.removeEventListener("load", onLoad)); };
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
          <img src={`${githubPagesBasePath}/bespoke-sheep-lineup-transparent.png`} alt="" />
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
                <img src={`${githubPagesBasePath}/club/blue-room.jpg`} alt="Hands above a crowded dance floor under blue spotlights" />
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
              get more than 30 years of judgment and creative direction applied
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
                  <span className="promo-card-corner" aria-hidden="true" />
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
              <div className="case-visual" aria-hidden="true">
                <div className="case-desk">
                  <i className="case-bar"><b /></i>
                  <img className="case-scroll" src={`${githubPagesBasePath}/work/scroll/${project.shot}-desktop.webp`} alt="" loading="lazy" decoding="async" />
                </div>
                <div className="case-phone">
                  <img className="case-scroll" src={`${githubPagesBasePath}/work/scroll/${project.shot}-phone.webp`} alt="" loading="lazy" decoding="async" />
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
