import { useEffect, useState } from "react";
import { clinic } from "../data/clinic";

/** Abertura breve: árvore + nome, depois a cortina sobe. Some sozinha em ~2,6 s. */
export default function Intro() {
  const [on, setOn] = useState(() => typeof document !== "undefined" && document.documentElement.classList.contains("intro"));
  const [out, setOut] = useState(false);

  useEffect(() => {
    if (!on) return;
    const root = document.documentElement;
    const t1 = setTimeout(() => {
      setOut(true);
      root.classList.remove("intro"); // libera a entrada do hero
    }, 1700);
    const t2 = setTimeout(() => setOn(false), 2800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [on]);

  if (!on) return null;
  return (
    <div
      className={`intro-curtain fixed inset-0 z-[100] grid place-items-center bg-sage-soft ${out ? "out" : ""}`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center text-center">
        <img src="/img/arvore.webp" width={305} height={310} alt="" className="intro-logo h-24 w-auto sm:h-28" />
        <p className="intro-name mt-6 font-display text-[2rem] font-medium tracking-wide sm:text-[2.4rem]">
          {clinic.name}
        </p>
        <span className="intro-line mt-3 block h-px w-24 bg-sage-dark" />
        <p className="intro-role mt-3 text-[0.7rem] font-medium uppercase tracking-[0.28em] text-olive">
          {clinic.role} · {clinic.crp}
        </p>
      </div>
    </div>
  );
}
