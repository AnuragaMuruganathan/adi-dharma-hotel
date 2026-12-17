import Image from "next/image";
import Split from "./Split";

const OFFERS = [
  { t: "Balinese Breeze Package", img: "poolbar", alt: "Sunken bar beside the pool", href: "https://reserveonline.id/s/6A9119B",
    d: "Slow down, sip and soak up Bali. Relaxing moments by the pool, the lively streets of Kuta, and a comfortable retreat to return to." },
  { t: "Coffee Lover Stay", img: "coffee", alt: "Two cups of coffee with latte art", href: "https://reserveonline.id/s/6A9A541",
    d: "Wake up to the aroma of freshly brewed coffee, with daily free-flow coffee and a comfortable room to unwind in." },
];

export default function Offers() {
  return (
    <section id="offers" className="offers screen">
      <div className="offers-copy" data-rise-group>
        <Split>Book direct for the best rate</Split>
        <p data-rise>The best online rates are guaranteed on the hotel’s own website.</p>
        <ul className="promise">
          <li data-rise>Best online rates guaranteed</li><li data-rise>No hidden fees</li><li data-rise>No reservation fees</li>
        </ul>
      </div>
      {OFFERS.map((o) => (
        <article key={o.t} className="offer" data-tilt>
          <figure className="frame" data-tide><Image src={`/img/${o.img}.webp`} alt={o.alt} width={1200} height={800} loading="lazy" /></figure>
          <h3>{o.t}</h3>
          <p>{o.d}</p>
          <a className="btn btn-ink" href={o.href} target="_blank" rel="noreferrer">Book this offer</a>
        </article>
      ))}
    </section>
  );
}
