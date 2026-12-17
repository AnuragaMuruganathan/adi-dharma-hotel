"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Split from "./Split";
import { PLACES } from "./data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const clock = (h) => {
  const t = (Math.round(h * 4) / 4) % 24, H = Math.floor(t), m = Math.round((t - H) * 60);
  return `${((H + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${H < 12 ? "AM" : "PM"}`;
};
const sky = (h) => (h < 5.5 || h >= 19 ? "night" : h < 9 ? "dawn" : h < 16.5 ? "noon" : "dusk");

export default function Day() {
  const [hour, setHour] = useState(11);
  const [sel, setSel] = useState(4);
  const [last, setLast] = useState(4);
  const root = useRef(null);
  const touched = useRef(false);
  const intent = useRef(0);
  const isOpen = (x, h = hour) => h >= x.from && h < x.to;
  const p = PLACES[sel];

  const show = (n) => { if (n !== sel) { setLast(sel); setSel(n); } };
  // Resting the mouse on a row previews its photo; just passing over does not
  const hover = (e, n) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(intent.current);
    intent.current = setTimeout(() => show(n), 140);
  };
  const leave = () => clearTimeout(intent.current);
  const move = (h) => {
    touched.current = true;
    setHour(h);
    // If the chosen place has closed, show one that is open at this hour
    if (!isOpen(PLACES[sel], h)) {
      const n = PLACES.findLastIndex((x) => isOpen(x, h));
      if (n >= 0) show(n);
    }
  };

  // The sun travels once on its own when the section arrives, then belongs to the visitor
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const o = { h: 6 };
    gsap.to(o, { h: 11, duration: 2.4, ease: "power2.inOut", onUpdate: () => { if (!touched.current) setHour(Math.round(o.h * 4) / 4); },
      scrollTrigger: { trigger: root.current, start: "top 55%", once: true } });
  }, { scope: root });

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || sel === last) return;
    const x = (hour / 24) * 100;
    gsap.fromTo(".day-stage .now", { clipPath: `circle(0% at ${x}% 100%)` }, { clipPath: `circle(145% at ${x}% 100%)`, duration: 1.1, ease: "power3.inOut", clearProps: "clipPath" });
    gsap.fromTo(".day-note > *", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: "power3.out" });
  }, { scope: root, dependencies: [sel] });

  return (
    <section id="experiences" className={`day screen sky-${sky(hour)}`} ref={root}>
      <div className="day-left" data-rise-group>
        <Split>Move the sun, plan the day</Split>
        <p data-rise>Slide through a day at the hotel and see what is open at that hour.</p>
        <div className="dial" data-rise>
          <output className="time" htmlFor="sun">{clock(hour)}</output>
          <input id="sun" type="range" min="0" max="23.75" step="0.25" value={hour} aria-label="Time of day" aria-valuetext={clock(hour)}
            onPointerDown={() => { touched.current = true; }} onChange={(e) => move(+e.target.value)} />
        </div>
        <ul className="hours">
          {PLACES.map((x, n) => (
            <li key={x.key} data-rise>
              <button aria-pressed={n === sel} className={isOpen(x) ? "open" : ""} onClick={() => { leave(); show(n); }}
                onPointerEnter={(e) => hover(e, n)} onPointerLeave={leave}>
                <span className="n">{x.name}</span>
                <span className="track" aria-hidden="true"><i style={{ left: `${(x.from / 24) * 100}%`, width: `${((x.to - x.from) / 24) * 100}%` }} /></span>
                <span className="t">{x.hours}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="day-right">
        <div className="day-stage frame" data-tide>
          <div className="layer"><Image src={`/img/${PLACES[last].img}.webp`} alt="" width={1200} height={800} loading="lazy" /></div>
          <div className="layer now" key={sel}><Image src={`/img/${p.img}.webp`} alt={p.name} width={1200} height={800} loading="lazy" /></div>
        </div>
        <div className="day-note" aria-live="polite">
          <h3>{p.name}</h3>
          <p><strong>{isOpen(p) ? "Open" : "Closed"} at this hour.</strong> {p.text}</p>
        </div>
      </div>
    </section>
  );
}
