"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { NAV, BOOK } from "./data";

export default function Header() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-48% 0px -48% 0px" }
    );
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const key = (e) => { if (e.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); } };
    const mq = window.matchMedia("(min-width: 1100px)");
    const close = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", key);
    mq.addEventListener("change", close);
    return () => { window.removeEventListener("keydown", key); mq.removeEventListener("change", close); };
  }, [open]);

  return (
    <header className="header">
      <a href="#home" className="logo" aria-label="Adi Dharma Kuta, home" onClick={() => setOpen(false)}>
        <Image src="/img/logo.png" alt="Adi Dharma Kuta" width={359} height={180} priority />
      </a>
      <nav id="menu" className={open ? "nav is-open" : "nav"} aria-label="Main">
        {NAV.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <a className="btn btn-gold header-book" href={BOOK} target="_blank" rel="noreferrer">Book now</a>
      <button ref={toggle} className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        <i /><i />
      </button>
    </header>
  );
}
