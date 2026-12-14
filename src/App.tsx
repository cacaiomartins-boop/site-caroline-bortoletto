import { useEffect, useLayoutEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Intro from "./components/Intro";
import { About, Approach, Care, Contact, Faq, Journey, Reviews, Steps, Themes, Tools } from "./components/Sections";

export default function App() {
  // O HTML pré-renderizado fica oculto (classe .pre) até o React assumir
  useLayoutEffect(() => document.documentElement.classList.remove("pre"), []);

  // "Aparecer ao rolar": marca cada .reveal quando entra na tela
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Intro />
      <Header />
      <main>
        <Hero />
        <Approach />
        <Journey />
        <Themes />
        <Tools />
        <About />
        <Care />
        <Steps />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
