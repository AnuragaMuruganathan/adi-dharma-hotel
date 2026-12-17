"use client";
import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Split from "./Split";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PICS = [
  ["courtyard", "Entrance courtyard"], ["pond", "Fish pond in the garden"], ["lobby", "Open lobby pavilion"], ["poolaccess2", "Terrace beside the pool"],
  ["aerial", "Hotel roofs and gardens from above"], ["night", "Lobby at night"], ["path", "Garden path"], ["family2", "Balcony over the gardens"],
  ["nightgarden", "Gardens after dark"], ["poolbar", "Sunken bar and pool"],
];

export default function Gallery() {
  const root = useRef(null), ring = useRef(null);

  useGSAP(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = { scroll: calm ? 0 : -75, drag: 75, idle: 0, v: 0 };
    let down = false, px = 0, on = false;
    if (calm) s.drag = 0;
    const cards = gsap.utils.toArray(".ring figure", root.current);
    const put = () => {
      const a = s.scroll + s.drag + s.idle;
      ring.current.style.setProperty("--a", `${a}deg`);
      cards.forEach((c, i) => {
        let d = (((a + i * 36) % 360) + 360) % 360;
        if (d > 180) d = 360 - d;
        c.style.opacity = d > 100 ? 0 : 1 - Math.max(0, d - 45) / 70;
      });
    };
    ScrollTrigger.create({ trigger: root.current, start: "top bottom", end: "bottom top",
      onUpdate: (x) => { if (!calm) s.scroll = x.progress * -150; }, onToggle: (x) => { on = x.isActive; } });
    const tick = () => {
      if (!on) return;
      if (!down) { s.drag += s.v; s.v *= 0.94; if (!calm) s.idle -= 0.03; }
      put();
    };
    gsap.ticker.add(tick);
    const el = root.current.querySelector(".ring-view");
    const dn = (e) => { down = true; px = e.clientX; s.v = 0; el.setPointerCapture(e.pointerId); el.classList.add("grab"); };
    const mv = (e) => { if (!down) return; s.v = (e.clientX - px) * 0.1; s.drag += s.v; px = e.clientX; };
    const up = () => { down = false; el.classList.remove("grab"); };
    const key = (e) => { const k = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (k) { e.preventDefault(); s.v = k * 2.2; } };
    const on_ = [["pointerdown", dn], ["pointermove", mv], ["pointerup", up], ["pointercancel", up], ["keydown", key]];
    on_.forEach(([n, f]) => el.addEventListener(n, f));
    put();
    return () => { gsap.ticker.remove(tick); on_.forEach(([n, f]) => el.removeEventListener(n, f)); };
  }, { scope: root });

  return (
    <section id="gallery" className="gallery screen" ref={root}>
      <div className="gallery-top">
        <Split>Take a turn through the gardens</Split>
        <p>Drag the pictures to walk from the courtyard to the pool.</p>
      </div>
      <div className="ring-view" tabIndex={0} role="group" aria-label="Photo ring. Use the left and right arrow keys to turn it.">
        <div className="ring" ref={ring}>
          {PICS.map(([f, alt], i) => (
            <figure key={f} style={{ "--k": i }}>
              <Image src={`/img/${f}.webp`} alt="" width={1000} height={563} loading="lazy" draggable={false} />
              <figcaption>{alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
