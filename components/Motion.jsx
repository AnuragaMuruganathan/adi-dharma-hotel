"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import Snap from "lenis/snap";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Motion({ children }) {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ lerp: 0.11, anchors: { duration: 1.15 } });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // On desktop every section is exactly one screen, so settle on the nearest one.
      let snap;
      if (window.matchMedia("(min-width: 1100px) and (min-height: 640px)").matches) {
        snap = new Snap(lenis, { type: "proximity", distanceThreshold: "28%", debounce: 220, duration: 0.8 });
        gsap.utils.toArray("main > section, footer.contact").forEach((el) => snap.addElement(el, { align: ["start"] }));
      }

      // Headline words rise out of their own line
      gsap.utils.toArray("[data-split]").forEach((h) => {
        gsap.from(h.querySelectorAll(".wi"), {
          yPercent: 115, rotate: 4, duration: 0.9, ease: "power4.out", stagger: 0.055,
          scrollTrigger: { trigger: h, start: "top 88%", once: true },
        });
      });

      // Supporting items drift up in groups
      gsap.utils.toArray("[data-rise-group]").forEach((g) => {
        gsap.from(g.querySelectorAll("[data-rise]"), {
          y: 30, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.08,
          scrollTrigger: { trigger: g.closest("section, footer"), start: "top 55%", once: true },
          clearProps: "transform,opacity,visibility",
        });
      });

      // The tide: pictures fill from the bottom behind a moving wave edge
      gsap.utils.toArray("[data-tide]").forEach((el, i) => {
        el.classList.add("tide");
        gsap.fromTo(el, { "--tx": "0%", "--ty": "-500%" }, {
          "--tx": "100%", "--ty": "100%", duration: 1.7, ease: "power2.inOut", delay: (i % 3) * 0.1,
          scrollTrigger: { trigger: el.closest("section, footer"), start: "top 62%", once: true },
          onComplete: () => el.classList.remove("tide"),
        });
      });
      gsap.utils.toArray("[data-tide] > img").forEach((img) => {
        gsap.fromTo(img, { yPercent: -5 }, {
          yPercent: 4, ease: "none",
          scrollTrigger: { trigger: img.parentNode, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      // The statement fills with ink as it is read
      gsap.utils.toArray("[data-ink]").forEach((p) => {
        gsap.fromTo(p.querySelectorAll("span"), { opacity: 0.28 }, {
          opacity: 1, stagger: 0.06, ease: "none",
          scrollTrigger: { trigger: p.closest("section"), start: "top 55%", end: "top 2%", scrub: 0.6 },
        });
      });

      gsap.utils.toArray("[data-count]").forEach((n) => {
        const end = +n.dataset.count, o = { v: 0 };
        gsap.to(o, { v: end, duration: 1.4, ease: "power2.out", onUpdate: () => (n.textContent = Math.round(o.v)),
          scrollTrigger: { trigger: n.closest("section"), start: "top 50%", once: true } });
      });

      // The logo's wave draws itself
      gsap.utils.toArray("[data-draw] path").forEach((p, i) => {
        const len = p.getTotalLength();
        gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, {
          strokeDashoffset: 0, ease: "none",
          scrollTrigger: { trigger: p.closest("section, footer"), start: "top 70%", end: "top 2%", scrub: 1 + i * 0.3 },
        });
      });

      return () => { gsap.ticker.remove(tick); snap?.destroy(); lenis.destroy(); };
    });

    // Tilting surfaces, for real pointers only
    mm.add("(hover: hover) and (prefers-reduced-motion: no-preference)", () => {
      const off = [];
      root.current.querySelectorAll("[data-tilt]").forEach((el) => {
        gsap.set(el, { transformPerspective: 1000 });
        const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3" });
        const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3" });
        const move = (e) => {
          const r = el.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 9);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 7);
        };
        const leave = () => { rx(0); ry(0); };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        off.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
      });
      return () => off.forEach((f) => f());
    });
  }, { scope: root });

  return <div ref={root}>{children}</div>;
}
