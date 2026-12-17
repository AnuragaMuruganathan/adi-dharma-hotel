"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import Split from "./Split";
import { ROOMS, BOOK } from "./data";

const S = "https://www.adidharmahotelkuta.com";
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const plus = (day, n) => { const [y, m, d] = day.split("-").map(Number); return new Date(y, m - 1, d + n); };
const nice = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short" });

const kuta = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Makassar" });

function Desk() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(kuta.format(new Date()));
    tick();
    const t = setInterval(tick, 15000);
    return () => clearInterval(t);
  }, []);
  return (
    <figure className="desk">
      <div className="frame" data-tide><span><Image src="/img/reception.webp" alt="A receptionist taking a phone call at the front desk" width={1000} height={563} loading="lazy" /></span></div>
      <figcaption data-rise>Reception is open 24 hours.{time && <> It’s <b>{time}</b> in Kuta.</>}</figcaption>
    </figure>
  );
}

function Stepper({ label, value, set, min, max, one, many }) {
  return (
    <div className="cell" role="group" aria-label={many}>
      <span className="cell-label">{label}</span>
      <div className="stepper">
        <button type="button" onClick={() => set(value - 1)} disabled={value <= min} aria-label={`Fewer ${many}`}>−</button>
        <output aria-live="polite"><b key={value}>{value}</b> {value === 1 ? one : many}</output>
        <button type="button" onClick={() => set(value + 1)} disabled={value >= max} aria-label={`More ${many}`}>+</button>
      </div>
    </div>
  );
}

export default function Contact() {
  const [room, setRoom] = useState(ROOMS[0].id);
  const [nights, setNights] = useState(3);
  const [adults, setAdults] = useState(2);
  const [today, setToday] = useState("");
  const [arrive, setArrive] = useState("");

  // Dates depend on the visitor's clock, so they are filled in after load
  useEffect(() => {
    const t = iso(new Date());
    setToday(t);
    setArrive(iso(plus(t, 1)));
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const q = new URLSearchParams({ "room_type_id[]": room, checkin: arrive, checkout: iso(plus(arrive, nights)), room: 1, adult: adults });
    window.open(`${BOOK}?${q}`, "_blank", "noopener");
  };

  return (
    <footer id="contact" className="contact screen">
      <div className="contact-main">
        <div className="contact-copy" data-rise-group>
          <div>
            <Split>Pick your door, then your dates</Split>
            <p className="contact-lead" data-rise>Choose a room and when you arrive. Live rates open on the hotel’s own booking page.</p>
          </div>
          <Desk />
          <address>
            <div data-rise>
              <h3>Find us</h3>
              <a href="https://www.google.com/maps/search/?api=1&query=Adi+Dharma+Hotel+Kuta+Jalan+Benesari" target="_blank" rel="noreferrer">Jalan Benesari, Kuta, Badung, Bali 80361, Indonesia</a>
            </div>
            <div data-rise>
              <h3>Call or write</h3>
              <a href="tel:+62361754280">+62 361 754 280</a>
              <a href="tel:+62818177790">+62 818 177 790</a>
              <a href="mailto:sales@adidharmahotel.com">sales@adidharmahotel.com</a>
            </div>
          </address>
        </div>

        <form className="book" onSubmit={submit}>
          <fieldset className="doors">
            <legend>Choose a room</legend>
            {ROOMS.map((r) => (
              <label key={r.id} className="door">
                <input type="radio" name="room" checked={room === r.id} onChange={() => setRoom(r.id)} />
                <span className="door-photo" data-tide><span><Image src={`/img/${r.img}.webp`} alt="" width={1200} height={800} loading="lazy" /></span></span>
                <span className="door-name"><b>{r.name}</b><small>{r.size} m²<i>, {r.view.toLowerCase()}</i></small></span>
              </label>
            ))}
          </fieldset>
          <div className="stay">
            <div className="cell">
              <label className="cell-label" htmlFor="arrive">Arriving</label>
              <input id="arrive" type="date" required min={today} value={arrive} onChange={(e) => setArrive(e.target.value)} />
            </div>
            <Stepper label={arrive ? `Leaving ${nice.format(plus(arrive, nights))}` : "Staying"} value={nights} set={setNights} min={1} max={30} one="night" many="nights" />
            <Stepper label="Guests" value={adults} set={setAdults} min={1} max={5} one="adult" many="adults" />
            <button className="btn btn-gold" type="submit">Check availability</button>
          </div>
        </form>
      </div>

      <div className="foot">
        <Image src="/img/logo.png" alt="Adi Dharma Kuta" width={359} height={180} loading="lazy" />
        <nav aria-label="Footer">
          <a href="https://www.instagram.com/adidharmahotel/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.facebook.com/adidharmahotel" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://www.tiktok.com/@adidharmahotel/" target="_blank" rel="noreferrer">TikTok</a>
          <a href={`${S}/wp-content/uploads/2026/11/e-Brochures-Adi-Dharma-Hotel.pdf`} target="_blank" rel="noreferrer">E-brochure</a>
          <a href={`${S}/terms-conditions/`} target="_blank" rel="noreferrer">Terms</a>
          <a href={`${S}/privacy-policy/`} target="_blank" rel="noreferrer">Privacy</a>
        </nav>
        <p>© 2026 Adi Dharma Hotel</p>
      </div>
    </footer>
  );
}
