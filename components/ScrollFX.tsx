"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Site-wide scroll motion. Rules: transform/opacity only, every effect stays inside its own
 * (overflow: clip) section, no pinning, reveals play once, reduced-motion users get the final state.
 */
export default function ScrollFX() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Single blocks rise in.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Groups: children follow each other.
      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        gsap.from(group.children, {
          y: 24,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        });
      });

      // Gallery photos settle from a slight zoom while the section scrolls into view.
      gsap.utils.toArray<HTMLElement>("img.scrub").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.14 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: img.closest("section"), start: "top bottom", end: "top top", scrub: 0.6 },
          },
        );
      });

      // Stat figures count up once when they come into view.
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const n = { v: 0 };
        gsap.to(n, {
          v: end,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => (el.textContent = String(Math.round(n.v))),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // Giant band words drift sideways, alternate lines in opposite directions, while the band passes.
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        const dir = Number(el.dataset.drift) || 1;
        gsap.fromTo(
          el,
          { xPercent: -8 * dir },
          { xPercent: 8 * dir, ease: "none", scrollTrigger: { trigger: el.closest("section"), start: "top bottom", end: "bottom top", scrub: 0.8 } },
        );
      });

      // The photo stack fans open as the band scrolls in.
      gsap.utils.toArray<HTMLElement>("[data-fan]").forEach((fan) => {
        const cards = [...fan.children] as HTMLElement[];
        gsap.fromTo(
          cards,
          { rotation: (k: number) => (1 - k) * 7, scale: 0.94 },
          { rotation: 0, scale: 1, ease: "none", scrollTrigger: { trigger: fan.closest("section"), start: "top bottom", end: "top 25%", scrub: 0.8 } },
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  return null;
}
