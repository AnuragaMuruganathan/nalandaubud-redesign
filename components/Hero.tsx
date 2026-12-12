"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Pic, { type Box } from "./Pic";
import { Arrow } from "./Icons";
import { heroTags, ringCards } from "@/lib/content";

// Full-bleed background: the whole hero on desktop, the tall stacked hero on phones.
const BG_BOX: Box = { dw: "100vw", dh: "calc(100vh - 72px)", mw: "100vw", mh: "960px" };

/** True once the page has loaded: the cards turned away from the viewer are mounted only then. */
function useLoaded() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const done = () => setTimeout(() => setLoaded(true), 400);
    if (document.readyState === "complete") {
      done();
      return;
    }
    window.addEventListener("load", done, { once: true });
    return () => window.removeEventListener("load", done);
  }, []);
  return loaded;
}

// Cards that face the viewer when the ring starts: front, and one either side.
const FRONT = new Set([0, 1, ringCards.length - 1]);

export default function Hero() {
  const ring = useRef<HTMLDivElement>(null);
  const loaded = useLoaded();

  // The ring turns only while it is on screen.
  useEffect(() => {
    const el = ring.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-paused", !e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="home" className="frame hero on-ink" aria-label="Nālandā Ubud venue rental">
      <div className="hero__bg" aria-hidden="true">
        <Pic name="garden-shala" alt="" box={BG_BOX} priority position="40% 55%" />
      </div>
      <div className="wrap">
        <div className="hero__text">
          <h1>
            <span className="line">
              <span>Venue</span>
            </span>
            <span className="line">
              <span>rental</span>
            </span>
            <span className="line">
              <span>
                <em>in Ubud</em>
              </span>
            </span>
          </h1>
          <p className="lead" data-hero-fade>
            A consecrated open-air yoga shala in Penestanan for retreats, teacher trainings and workshops.
          </p>
          <ul className="tags" data-hero-fade aria-label="Events we host">
            {heroTags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="btns" data-hero-fade>
            <a href="#contact" className="btn">
              Get in touch <Arrow />
            </a>
            <a href="#facilities" className="btn btn--light">
              See the shala
            </a>
          </div>
        </div>

        <div className="orbit" ref={ring} role="img" aria-label="Photos of the shala, temple garden and dining pavilion turning slowly">
          <div className="orbit__track">
            {ringCards.map((c, k) => (
              <div className="orbit__card" key={c.name} style={{ "--i": k } as CSSProperties}>
                {/* Pre-cropped portrait files (ring-*.webp, 440×1100) so a narrow card never downloads a wide photo. */}
                {(FRONT.has(k) || loaded) && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={`/img/ring-${c.name}.webp`}
                    alt=""
                    width={440}
                    height={1100}
                    loading={k === 0 ? "eager" : "lazy"}
                    fetchPriority={k === 0 ? "high" : "auto"}
                    decoding="async"
                    draggable={false}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
