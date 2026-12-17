import Header from "../components/Header";
import Motion from "../components/Motion";
import Hero from "../components/Hero";
import About from "../components/About";
import Rooms from "../components/Rooms";
import Day from "../components/Day";
import Dining from "../components/Dining";
import Gallery from "../components/Gallery";
import Offers from "../components/Offers";
import Contact from "../components/Contact";

export default function Page() {
  return (
    <Motion>
      <a className="skip" href="#about">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Rooms />
        <Day />
        <Dining />
        <Gallery />
        <Offers />
      </main>
      <Contact />
    </Motion>
  );
}
