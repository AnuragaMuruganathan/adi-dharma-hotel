"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Split from "./Split";
import { ROOMS, bookRoom } from "./data";

const U = 24; // drawing units per metre

export default function Rooms() {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(0);
  const root = useRef(null);
  const dim = useRef({ w: ROOMS[0].w, d: ROOMS[0].d });
  const room = ROOMS[i];

  const pick = (n) => { if (n !== i) { setPrev(i); setI(n); } };
  const keys = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const n = (i + step + ROOMS.length) % ROOMS.length;
    pick(n);
    document.getElementById(`tab-${n}`)?.focus();
  };

  useGSAP(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = gsap.utils.selector(root);
    // The plan is extruded from the real room dimensions, so it morphs true to scale
    const draw = () => {
      const w = dim.current.w * U, d = dim.current.d * U, h = 46, c = 0.82, s = 0.42;
      const P = (x, y, z) => `${((x - y) * c).toFixed(1)},${((x + y) * s - z).toFixed(1)}`;
      const W = w / 2, D = d / 2;
      const set = (sel, pts) => q(sel)[0].setAttribute("points", pts.join(" "));
      set(".pf", [P(-W, -D, 0), P(W, -D, 0), P(W, D, 0), P(-W, D, 0)]);
      set(".pl", [P(-W, -D, 0), P(-W, D, 0), P(-W, D, h), P(-W, -D, h)]);
      set(".pr", [P(-W, -D, 0), P(W, -D, 0), P(W, -D, h), P(-W, -D, h)]);
      const bed = (sel, x, y) => set(sel, [P(x, y, 11), P(x + 38, y, 11), P(x + 38, y + 48, 11), P(x, y + 48, 11)]);
      bed(".b1", -W + 26, -D + 5);
      bed(".b2", -W + 74, -D + 5);
    };
    draw();
    gsap.to(dim.current, { w: room.w, d: room.d, duration: calm ? 0 : 0.9, ease: "power3.inOut", onUpdate: draw });
    if (calm || prev === i) return;
    const dir = i > prev ? 1 : -1, at = dir > 0 ? "100%" : "0%";
    gsap.fromTo(q(".stage .now"), { clipPath: `ellipse(20% 0% at 50% ${at})` }, { clipPath: `ellipse(150% 130% at 50% ${at})`, duration: 1, ease: "power3.inOut", clearProps: "clipPath" });
    gsap.fromTo(q(".stage .now img"), { scale: 1.14 }, { scale: 1, duration: 1.3, ease: "power3.out" });
    gsap.fromTo(q(".swap > *"), { y: 18 * dir, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.5, ease: "power3.out", delay: 0.1 });
  }, { scope: root, dependencies: [i] });

  return (
    <section id="rooms" className="rooms screen" ref={root}>
      <div className="rooms-list" data-rise-group>
        <Split>Four rooms, one garden</Split>
        <div role="tablist" aria-label="Rooms" aria-orientation="vertical" onKeyDown={keys}>
          {ROOMS.map((r, n) => (
            <button key={r.id} id={`tab-${n}`} role="tab" data-rise aria-selected={n === i} aria-controls="room-panel" tabIndex={n === i ? 0 : -1} onClick={() => pick(n)}>
              <span>{r.name}</span><small>{r.size} m²</small>
            </button>
          ))}
        </div>
        <svg className="plan" data-rise viewBox="-172 -116 344 206" role="img" aria-label={`Floor plan to scale, ${room.w} by ${room.d} metres`}>
          <polygon className="pl" /><polygon className="pr" /><polygon className="pf" /><polygon className="b1" /><polygon className="b2" />
        </svg>
      </div>
      <div className="rooms-show" id="room-panel" role="tabpanel" aria-labelledby={`tab-${i}`}>
        <div className="stage frame" data-tide>
          <div className="layer"><Image src={`/img/${ROOMS[prev].img}.webp`} alt="" width={1200} height={800} loading="lazy" /></div>
          <div className="layer now" key={i}><Image src={`/img/${room.img}.webp`} alt={room.name} width={1200} height={800} loading="lazy" /></div>
        </div>
        <div className="rooms-info">
          <div className="swap">
            <h3>{room.name}</h3>
            <p>{room.text}</p>
            <ul>
              <li>{room.beds}</li><li>{room.view}</li><li>{room.w} × {room.d} m</li><li>{room.units} units</li>
            </ul>
            <a className="btn btn-gold" href={bookRoom(room.id)} target="_blank" rel="noreferrer">Book this room</a>
          </div>
          <figure className="frame" data-tilt><Image key={room.img2} className="fade" src={`/img/${room.img2}.webp`} alt={`${room.name}, second view`} width={900} height={600} loading="lazy" /></figure>
        </div>
      </div>
    </section>
  );
}
