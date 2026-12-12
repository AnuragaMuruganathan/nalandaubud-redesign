"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Pic, { type Box } from "./Pic";
import { ArrowLeft, Arrow, Close } from "./Icons";
import { gallery, contact } from "@/lib/content";
import { srcFor, srcSetFor } from "@/lib/images";

const slots = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];

// Cell sizes in the 6×3 desktop mosaic (2 columns on mobile); +14% for the scroll zoom.
function galleryBox(slot: string): Box {
  const wide = slot === "a" || slot === "h";
  const tall = slot === "a" || slot === "d" || slot === "g";
  return {
    dw: wide ? "37vw" : "19vw",
    dh: `calc((89vh - 72px) * ${tall ? 0.76 : 0.38})`,
    mw: slot === "a" || slot === "j" ? "114vw" : "57vw",
    mh: slot === "a" ? "390px" : "195px",
  };
}

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const go = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + gallery.length) % gallery.length)), []);
  const close = useCallback(() => {
    setOpen(null);
    lastFocus.current?.focus();
  }, []);

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        // Keep focus inside the dialog.
        const f = [...document.querySelectorAll<HTMLElement>(".lightbox button")];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go, close]);

  return (
    <section id="gallery" className="frame gallery on-ink" aria-labelledby="gal-h">
      <div className="wrap">
        <div className="gal" data-reveal-group>
          <div className="gal__title">
            <h2 id="gal-h">
              <span className="ln">Inside</span>
              <span className="ln">
                <em translate="no">Nālandā</em>
              </span>
            </h2>
            <p className="lead">
              The shala, temple garden and dining pavilion.{" "}
              <a className="textlink" style={{ color: "var(--on-ink)" }} href={contact.instagram} target="_blank" rel="noopener noreferrer">
                More on Instagram
              </a>
            </p>
          </div>
          {gallery.map((g, k) => (
            <button
              key={g.name}
              type="button"
              className={`gal__item ${slots[k]}`}
              aria-label={`Open photo: ${g.alt}`}
              onClick={(e) => {
                lastFocus.current = e.currentTarget;
                setOpen(k);
              }}
            >
              <Pic
                name={g.name}
                alt={g.alt}
                box={galleryBox(slots[k])}
                position={g.position}
                className="scrub"
              />
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={gallery[open].alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={open}
                src={srcFor(gallery[open].name)}
                srcSet={srcSetFor(gallery[open].name)}
                sizes="90vw"
                alt={gallery[open].alt}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
            <button ref={closeRef} type="button" className="lb-btn lb-close" aria-label="Close photo" onClick={close}>
              <Close />
            </button>
            <button type="button" className="lb-btn lb-prev" aria-label="Previous photo" onClick={() => go(-1)}>
              <ArrowLeft />
            </button>
            <button type="button" className="lb-btn lb-next" aria-label="Next photo" onClick={() => go(1)}>
              <Arrow />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
