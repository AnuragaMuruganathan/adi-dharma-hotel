import Image from "next/image";
import Split from "./Split";

export default function Dining() {
  return (
    <section id="dining" className="dining screen">
      <div className="dining-top">
        <Split>Dinner under a Balinese roof</Split>
        <p>Adi Cempaka Restaurant and Bar is open every day, with Indonesian and international favourites and 54 seats in the pavilion.</p>
      </div>
      <figure className="frame d-main" data-tide><Image src="/img/restaurant.webp" alt="Adi Cempaka open-air restaurant under a timber roof" width={1300} height={731} loading="lazy" /></figure>
      <figure className="frame d-side" data-tide><Image src="/img/cocktail.webp" alt="Three cocktails by the pool" width={800} height={1037} loading="lazy" /></figure>
      <div className="menu" data-rise-group>
        <div data-rise><h3>Breakfast</h3><p>7 AM – 10 AM</p></div>
        <div data-rise><h3>Lunch and dinner</h3><p>11 AM – 11 PM, Indonesian and Western</p></div>
        <div data-rise><h3>Sunken bar</h3><p>11 AM – 7 PM, with Balinese and Mexican plates</p></div>
        <div data-rise><h3>To drink</h3><p>Cocktails, mocktails, beer, fresh juice, coffee and tea, with happy hours</p></div>
      </div>
    </section>
  );
}
