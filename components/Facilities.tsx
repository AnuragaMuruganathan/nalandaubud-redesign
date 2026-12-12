"use client";

import { useState } from "react";
import { Arrow } from "./Icons";
import { facilities } from "@/lib/content";

export default function Facilities() {
  const [i, setI] = useState(0);

  return (
    <section id="facilities" className="frame fac on-ink" aria-labelledby="fac-h">
      <div className="wrap">
        <div className="panel fac__intro" data-reveal-group>
          <h2 id="fac-h">
            <span className="ln">Facilities</span>
            <span className="ln">for your</span>
            <span className="ln">
              <em>event</em>
            </span>
          </h2>
          <p className="lead">Everything a teacher needs, in a shala designed around the garden.</p>
          <ul className="chips" aria-label="Highlights">
            <li>Up to 50 students</li>
            <li>Kitchen for 25</li>
            <li>Sound system</li>
            <li>Wi-Fi</li>
          </ul>
          <div className="btns">
            <a href="#gallery" className="btn btn--light">
              See the gallery <Arrow />
            </a>
          </div>
        </div>

        {/* Tall photo cards: the chosen one opens wide, the rest stay as narrow strips. */}
        <ul className="acc" data-reveal-group>
          {facilities.map((f, k) => (
            <li key={f.title} className="acc__item" data-open={k === i}>
              <button
                type="button"
                id={`acc-${k}`}
                className="acc__btn"
                aria-expanded={k === i}
                onMouseEnter={() => setI(k)}
                onFocus={() => setI(k)}
                onClick={() => setI(k)}
                onKeyDown={(e) => {
                  const n = facilities.length;
                  const next =
                    e.key === "ArrowRight" || e.key === "ArrowDown" ? (k + 1) % n
                    : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (k + n - 1) % n
                    : e.key === "Home" ? 0
                    : e.key === "End" ? n - 1
                    : -1;
                  if (next >= 0) {
                    e.preventDefault();
                    document.getElementById(`acc-${next}`)?.focus();
                  }
                }}
              >
                {/* Pre-cropped portrait files (fac-*.webp, 0.6 aspect) sized for the open card. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/img/fac-${f.image}.webp`} alt="" width={660} height={1100} loading="lazy" decoding="async" draggable={false} />
                <span className="acc__shade" aria-hidden="true" />
                <span className="acc__v" aria-hidden="true">
                  {f.title}
                </span>
                <span className="acc__info">
                  <strong>{f.title}</strong>
                  <span aria-hidden={k !== i}>{f.text}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
