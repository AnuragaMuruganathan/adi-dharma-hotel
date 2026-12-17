import Image from "next/image";
import Split from "./Split";

const INK = "Surrounded by lush gardens and inspired by Balinese charm, the hotel is a relaxing place to unwind while keeping you close to Bali’s lively beaches.";

export default function About() {
  return (
    <section id="about" className="about screen">
      <figure className="frame about-a" data-tide><Image src="/img/garden.webp" alt="Lily pond and gardens between the hotel wings" width={1200} height={675} /></figure>
      <div className="about-copy" data-rise-group>
        <Split>A timeless Balinese experience</Split>
        <p className="ink" data-ink>{INK.split(" ").map((w, i) => <span key={i}>{w} </span>)}</p>
        <p data-rise>Come for a family holiday, a getaway with friends or a relaxing escape, with comfortable rooms, good food and warm Balinese hospitality.</p>
        <dl className="facts">
          <div data-rise><dt>rooms in four types</dt><dd data-count="86">86</dd></div>
          <div data-rise><dt>m² in the family room</dt><dd data-count="38">38</dd></div>
          <div data-rise><dt>hour reception</dt><dd data-count="24">24</dd></div>
        </dl>
      </div>
      <div className="about-b">
        <figure className="frame" data-tide><Image src="/img/path.webp" alt="Stone path through the tropical garden" width={1000} height={562} loading="lazy" /></figure>
        <svg className="wave" data-draw viewBox="0 0 300 60" aria-hidden="true" fill="none">
          <path d="M4 34C50 10 92 8 138 24s96 22 158-8" /><path d="M60 48c40-14 74-10 110-2s66 6 96-10" />
        </svg>
        <figure className="frame" data-tide><Image src="/img/reception.webp" alt="Reception desk with carved Balinese details" width={1000} height={563} loading="lazy" /></figure>
      </div>
    </section>
  );
}
