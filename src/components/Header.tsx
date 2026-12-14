import { useEffect, useState } from "react";
import { clinic, nav, waLink } from "../data/clinic";
import { WhatsIcon } from "./ui";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid || open ? "bg-cream/90 shadow-[0_1px_0_rgba(107,108,92,0.14)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#topo" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <img src="/img/arvore.webp" width={305} height={310} alt="" className="h-8 w-auto shrink-0 sm:h-9" />
          <span className="min-w-0 leading-tight">
            <span className="block whitespace-nowrap font-display text-[1.15rem] font-medium tracking-wide sm:text-[1.28rem]">
              {clinic.name}
            </span>
            <span className="block whitespace-nowrap text-[0.6rem] font-medium uppercase tracking-[0.2em] text-olive sm:text-[0.62rem] sm:tracking-[0.22em]">
              <span className="sm:hidden">{clinic.crp}</span>
              <span className="hidden sm:inline">
                {clinic.role} · {clinic.crp}
              </span>
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="relative text-[0.92rem] text-ink/80 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-sage-dark after:transition-all after:duration-300 hover:text-ink hover:after:w-full"
            >
              {n.label}
            </a>
          ))}
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-olive-deep px-5 py-2.5 text-[0.88rem] font-medium text-cream transition-colors hover:bg-ink"
          >
            <WhatsIcon className="h-4 w-4" />
            Agendar conversa
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chamar no WhatsApp"
            className="relative grid h-10 w-10 place-items-center rounded-full bg-olive-deep text-cream after:absolute after:-inset-0.5"
          >
            <WhatsIcon className="h-[1.15rem] w-[1.15rem]" />
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="relative grid h-10 w-10 place-items-center rounded-full border border-olive/40 after:absolute after:-inset-[3px]"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-px w-5 bg-ink transition-all duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-px w-5 bg-ink transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-5 bg-ink transition-all duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-olive/15 bg-cream px-5 pb-6 pt-3 lg:hidden" aria-label="Menu">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-olive/10 py-3.5 font-display text-2xl"
            >
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
