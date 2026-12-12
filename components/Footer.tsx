"use client";

import { useEffect, useRef } from "react";
import { contact, nav } from "@/lib/content";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  // Keep --footer-h equal to the real footer height so the last section + footer fill one screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${Math.ceil(el.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <footer ref={ref} className="footer">
      <div className="footer__in">
        <div className="footer__row">
          <a href="#home" className="footer__logo" aria-label="Nālandā Ubud, back to top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/logo-white.png" alt="Nālandā Ubud" width={300} height={56} />
          </a>
          <nav className="footer__nav" aria-label="Footer">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="footer__badge">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/yoga-alliance.webp" alt="Yoga Alliance registered school: RYS 200, RYS 300, RYS 500, YACEP" width={280} height={189} loading="lazy" />
          </div>
        </div>
        <div className="footer__meta">
          <span>{contact.address}</span>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
            {contact.phone}
          </a>
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <span className="copy">© 2026 Nālandā Ubud</span>
        </div>
      </div>
    </footer>
  );
}
