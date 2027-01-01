"use client";

import { Venue } from "../stage";
import { useCallback, useState, useEffect, useRef } from "react";
import { useMenu } from "../use-menu";
import { LeadButton } from "../lead-form";

const githubPagesBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Booking goes to email for now (Ozzie, Nov 25, 2026). Swap for a scheduling link later.
const eventPhotos = [
  { file: "skyline", alt: "Guests in silhouette against the St. Louis skyline and the Arch at dusk" },
  { file: "red-room", alt: "A packed dance floor in red light, seen from above" },
  { file: "blue-room", alt: "A crowd under blue light beams with hands in the air" },
  { file: "line", alt: "A line of guests along the barricade outside a venue at night" },
  { file: "decks", alt: "DJ decks with the crowd behind, shot on film" },
  { file: "dj-booth", alt: "A DJ booth built from speakers painted as cartoon faces" },
  { file: "blue-haze", alt: "A crowd facing a hazy blue-lit stage" },
  { file: "lasers", alt: "A packed room under yellow and purple lasers" },
];

const bookingHref =
  "mailto:ozzie@bespoke-mktg.com?subject=" +
  encodeURIComponent("Promotional Director walkthrough");

const processSteps = [
  {
    number: "01",
    title: "Brand Extraction",
    copy: "I pull the real personality, audience, strengths and opportunities out of the business you already built.",
  },
  {
    number: "02",
    title: "Night Identity",
    copy: "Each night you choose gets a name, a look and a platform plan, so people know what's happening and why they should be there. Identities are set during the Promotional System Build. The monthly retainer promotes the nights already established.",
  },
  {
    number: "03",
    title: "Hero Library Shoot",
    copy: "A separately priced shoot builds the photo and video library your venue needs to sell its food, drinks, crowd and nights.",
  },
  {
    number: "04",
    title: "30 Day Calendar",
    copy: "The first month is mapped before anything moves. Every post, promotion, update and call to action has a job.",
  },
];

const monthlyDeliverables = [
  { title: "Social and content" },
  { title: "Weekly night promotion" },
  { title: "Website updates" },
  { title: "Ticketing and RSVP setup, available on select tiers" },
  { title: "Reservations and catering", detail: "Reservation and catering inquiries answered for you. Available as an add-on." },
];

export default function PromotionalDirectorPage() {
  const room=useRef<HTMLElement>(null);
  useEffect(()=>{
    const panel=room.current;
    if(!panel || !window.IntersectionObserver)return;
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.intersectionRatio>=.55){panel.classList.add("active");observer.disconnect();}
    },{threshold:.55});
    observer.observe(panel);
    return ()=>observer.disconnect();
  },[]);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useMenu(menuOpen, closeMenu);

  return (
    <main className="pd-page">
      <section className="pd-hero" id="top">
        <header className="site-header">
          <a
            className="wordmark"
            href={`${githubPagesBasePath}/`}
            aria-label="bespoke MKTG home"
          >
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
            <a href="#top" onClick={() => setMenuOpen(false)}>Promotional Director</a>
            <a href={`${githubPagesBasePath}/#work`} onClick={() => setMenuOpen(false)}>Work</a>
            <a href={`${githubPagesBasePath}/#approach`} onClick={() => setMenuOpen(false)}>Approach</a>
            <a href={`${githubPagesBasePath}/#services`} onClick={() => setMenuOpen(false)}>Services</a>
            <a href={`${githubPagesBasePath}/#contact`} onClick={() => setMenuOpen(false)}>Contact</a>
            <span className="nav-plus" aria-hidden="true">+</span>
          </nav>
        </header>

        <div className="pd-hero-inner">
          <p className="pd-kicker">For independent bars, clubs and restaurants</p>
          <h1>
            <span>Your Director</span>
            <span>of Promotions.</span>
            <em>Without the salary.</em>
          </h1>
          <div className="pd-hero-bottom">
            <p>30+ years of filling rooms, now running your nights.</p>
            <LeadButton
              className="pd-button pd-button-light"
              href={bookingHref}
              service="Promotional Director"
              page="Promotional Director, top"
            >
              Book a 30-minute walkthrough
              <span className="ui-arrow ui-arrow-horizontal" aria-hidden="true" />
            </LeadButton>
          </div>
        </div>
        <span className="pd-hero-index" aria-hidden="true">01</span>
      </section>

      <section className="pd-problem pd-section" id="problem">
        <div className="pd-section-label">
          <span>02 / The problem</span>
          <span>The venue can&apos;t promote itself</span>
        </div>
        <div className="pd-problem-grid">
          <h2>Great nights.<br />Nobody knows.</h2>
          <div className="pd-large-copy">
            <p>
              Independent venues throw great nights that nobody hears about. No
              marketing staff. Social that shows up when someone remembers. A
              website nobody has touched in a year.
            </p>
            <p>
              You don&apos;t need another person waiting for instructions. You
              need senior promotional direction without another full-time
              salary on payroll.
            </p>
          </div>
        </div>
      </section>

      <section className="pd-proof pd-section" id="proof">
        <div className="pd-section-label pd-section-label-light">
          <span>03 / Proof</span>
          <span>Built in real rooms</span>
        </div>
        <div className="pd-proof-intro">
          <h2>Not learned<br />from a feed.</h2>
          <p>
            A career inside nightlife, hospitality and promotion. The
            judgment comes from building the night, reading the crowd and knowing
            what makes people move.
          </p>
        </div>

        <figure className="mq" ref={room} id="marquee">
          <img src={githubPagesBasePath+"/events/marquee.jpg"} loading="lazy" decoding="async" alt="The holiday crowd on the dance floor at Marquee, seen from the balcony" />
          <div className="mq-top"><b>bespoke <span>MKTG</span></b><small><span>Promotional</span> Director</small></div>
          <figcaption><strong>MARQUEE</strong>St. Louis, Missouri</figcaption>
        </figure>
        <p className="pd-career-label">
          Selected career highlights from more than 30 years working across hundreds of venues nationwide.
        </p>

        <div className="pd-credential-list">
          <article>
            <span>01</span>
            <h3>Director of Promotions</h3>
            <div className="pd-cred-body">
              <p className="pd-cred-facts">
                Home Nightclub, St. Louis. Angad Arts Hotel, St. Louis. TAO Las Vegas. Groove Jet, Miami. Centro-Fly, New York.
              </p>
              <p className="pd-cred-voice">
                Staffing, programming, partnerships, promotional teams, content direction
                and social media management. All of it shapes the culture of a venue.{" "}
                <em>The funny thing about nightlife is how much of the work happens during the day.</em>
              </p>
            </div>
          </article>
          <article>
            <span>02</span>
            <h3>Director of VIP Distribution</h3>
            <div className="pd-cred-body">
              <p className="pd-cred-facts">
                Hamptons Magazine, BlackBook, Manhattan File and Zink.
              </p>
              <p className="pd-cred-voice">
                We blanketed Manhattan and the Hamptons, from newsstands and modeling
                agencies to the right coffee tables. A bartender could be just as
                influential as the executive buying the back cover.{" "}
                <em>We knew which bartender.</em>
              </p>
            </div>
          </article>
          <article>
            <span>03</span>
            <h3>New York nightlife</h3>
            <div className="pd-cred-body">
              <p className="pd-cred-facts">
                Tunnel, Twilo, LIFE, Palladium, Limelight, Club USA, Roxy,
                Webster Hall, Exit, Veruka, Guesthouse Nightclub,
                Spotlight Live, Expo, System, Wonder Bar and Tavern on the Green.
              </p>
              <p className="pd-cred-voice">
                I could go on and on.{" "}
                <em>Let’s just say if you ran New York nightlife,
                chances are I ran your promotions.</em>
              </p>
            </div>
          </article>
          <article>
            <span>04</span>
            <h3>Sniper Marketing</h3>
            <div className="pd-cred-body">
              <p className="pd-cred-facts">
                I founded Sniper Marketing. Xbox, Diesel and Snapple were three
                of our 100+ clients. We had street teams in over 40 cities.
              </p>
              <p className="pd-cred-voice">
                We called it guerrilla marketing. The agencies called it
                unquantifiable.{" "}
                <em>Today they call it experiential marketing,
                and it has its own department.</em>
              </p>
            </div>
          </article>
        </div>

        <figure className="pd-rooms">
          <div className="night-strip">
            {["decks","blue-room","line"].map(file=>{
              const shot=eventPhotos.find(photo=>photo.file===file)!;
              return <img key={file} src={githubPagesBasePath+"/events/"+file+".jpg"} alt={shot.alt} loading="lazy" />;
            })}
          </div>
          <div className="pd-rooms-grid">
            {eventPhotos.filter(photo=>!["decks","blue-room","line"].includes(photo.file)).map((photo) => (
              <img
                key={photo.file}
                className={`pd-room pd-room-${photo.file}`}
                src={`${githubPagesBasePath}/events/${photo.file}.jpg`}
                alt={photo.alt}
                loading="lazy"
              />
            ))}
          </div>
          <figcaption>From Ozzie&apos;s events</figcaption>
        </figure>
      </section>

      <section className="pd-process pd-section" id="process">
        <div className="pd-section-label">
          <span>04 / How it works</span>
          <span>Build the system first</span>
        </div>
        <div className="pd-process-intro">
          <h2>Four moves.<br />Then every month.</h2>
          <p>
            The Promotional System Build comes first and is priced on its own,
            and so is the Hero Library Shoot. Then the monthly retainer keeps
            the nights visible, the calendar moving and every channel current.
          </p>
        </div>
        <div className="pd-process-grid">
          {processSteps.map((step) => (
            <article key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
        <div className="pd-ongoing">
          <span>Ongoing monthly work</span>
          <p>
            Direction, production, publishing, promotion and updates. One point
            of view stays on the whole business every month.
          </p>
        </div>
      </section>

      <section className="pd-crowds pd-section" id="crowds">
        <div className="pd-section-label pd-section-label-light">
          <span>05 / Two Crowd Theory</span>
          <span>One venue, two conversations</span>
        </div>
        <div className="pd-crowds-head">
          <p>Two Crowd Theory</p>
          <h2>Before 10pm.<br /><em>After 10pm.</em></h2>
        </div>
        <Venue />
        <div className="pd-crowd-grid">
          <article>
            <span>Before 10pm</span>
            <h3>Regulars and food.</h3>
            <p>
              The people who come for the kitchen, the neighborhood and the
              place they already trust.
            </p>
          </article>
          <article>
            <span>After 10pm</span>
            <h3>The night crowd.</h3>
            <p>
              The people deciding where the energy is and who they want to be
              around.
            </p>
          </article>
        </div>
        <p className="pd-crowds-close">One system that speaks to both.</p>
      </section>

      <section className="pd-monthly pd-section" id="monthly">
        <div className="pd-section-label">
          <span>06 / Every month</span>
          <span>The work that keeps the calendar moving</span>
        </div>
        <div className="pd-monthly-layout">
          <h2>What you get<br />each month.</h2>
          <div className="pd-deliverable-list">
            {monthlyDeliverables.map((deliverable, index) => (
              <article key={deliverable.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{deliverable.title}</h3>
                  {deliverable.detail && <p>{deliverable.detail}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pd-final" id="contact">
        <div>
          <span>07 / Your move</span>
          <h2>You already know<br />which nights aren&apos;t working.</h2>
          <LeadButton className="pd-button pd-button-dark" href={bookingHref} service="Promotional Director" page="Promotional Director, bottom">
            Book a 30-minute walkthrough
            <span className="ui-arrow ui-arrow-horizontal" aria-hidden="true" />
          </LeadButton>
        </div>
      </section>

      <footer>
        <a className="wordmark footer-mark" href={`${githubPagesBasePath}/`}>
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
