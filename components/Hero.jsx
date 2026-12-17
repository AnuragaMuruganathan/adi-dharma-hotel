import PoolScene from "./PoolScene";
import Split from "./Split";
import { BOOK } from "./data";

export default function Hero() {
  return (
    <section id="home" className="hero screen">
      <div className="hero-copy">
        <Split as="h1" className="hero-title">Discover your tropical hideaway in Kuta</Split>
        <p className="lead hero-in" style={{ "--d": "0.45s" }}>
          Lush gardens, an inviting pool and warm Balinese hospitality, close to the beach, shopping and dining.
        </p>
        <div className="actions hero-in" style={{ "--d": "0.6s" }}>
          <a className="btn btn-gold" href={BOOK} target="_blank" rel="noreferrer">Book now</a>
          <a className="btn btn-soft" href="#rooms">See the rooms</a>
        </div>
      </div>
      <PoolScene />
    </section>
  );
}
