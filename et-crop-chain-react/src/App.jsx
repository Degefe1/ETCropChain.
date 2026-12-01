import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Products from "./components/Products.jsx";
import { TrustBar, Why, Process, About } from "./components/Sections.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import MusicButton from "./components/MusicButton.jsx";
import { initAnalytics, track } from "./analytics.js";
import { reduceMotion } from "./utils.js";
import { crops } from "./data.js";

export default function App() {
  const [crop, setCrop] = useState(crops[0].name);

  // analytics: clicks and scroll depth
  useEffect(() => {
    initAnalytics();
    const onClick = (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      const h = a.getAttribute("href") || "";
      if (a.classList.contains("pc")) track("product_interest", { crop: a.dataset.p });
      else if (h.includes("wa.me")) track("whatsapp_click");
      else if (h.startsWith("mailto:")) track("email_click");
      else if (h.startsWith("tel:")) track("call_click");
      else if (h.includes("instagram.com")) track("instagram_click");
    };
    const done = {};
    const onScroll = () => {
      const d = document.documentElement;
      const p = Math.round((100 * (window.scrollY + window.innerHeight)) / d.scrollHeight);
      [25, 50, 75, 100].forEach((m) => {
        if (p >= m && !done[m]) { done[m] = 1; track("scroll_depth", { percent: m }); }
      });
    };
    document.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // reveal-on-scroll
  useEffect(() => {
    const els = document.querySelectorAll(".rv");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <TrustBar />
        <Products onPick={setCrop} />
        <Why />
        <Process />
        <About />
        <Contact crop={crop} setCrop={setCrop} />
      </main>
      <Footer />
      <MusicButton />
    </>
  );
}
