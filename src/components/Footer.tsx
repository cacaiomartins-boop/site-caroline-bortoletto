import { clinic, nav } from "../data/clinic";

export default function Footer() {
  return (
    <footer className="bg-cream pb-10 pt-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <a href="#topo" className="flex items-center gap-6 sm:gap-7">
            <img src="/img/arvore.webp" width={331} height={340} alt="" className="h-14 w-auto" />
            <span className="leading-tight">
              <span className="block font-display text-3xl font-medium">{clinic.name}</span>
              <span className="block text-[0.7rem] uppercase tracking-[0.22em] text-olive">
                {clinic.role} · {clinic.crp}
              </span>
            </span>
          </a>
          <nav className="flex flex-wrap gap-x-7 gap-y-2 text-[0.92rem] text-ink/75" aria-label="Rodapé">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="transition-colors hover:text-ink">
                {n.label}
              </a>
            ))}
            <a href={clinic.doctoralia} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
              Doctoralia
            </a>
          </nav>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-olive/20 pt-6 text-[0.78rem] text-olive md:flex-row">
          <p>
            © {new Date().getFullYear()} {clinic.name}. Atendimento psicológico online e presencial em{" "}
            {clinic.city.split(",")[0]}.
          </p>
          <p>Psicoterapia não substitui atendimento de urgência. Em crise, ligue 188 (CVV) ou 192 (SAMU).</p>
        </div>
      </div>
    </footer>
  );
}
