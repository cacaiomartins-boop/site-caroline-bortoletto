import { clinic, heroText } from "../data/clinic";
import { Button, Dots, Eyebrow, Sprig, WhatsButton } from "./ui";

export default function Hero() {
  return (
    <section id="topo" className="relative flex min-h-[100svh] items-center overflow-hidden pb-10 pt-24 lg:pb-8 lg:pt-20">
      {/* fundo suave */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[44rem] w-[44rem] rounded-full bg-sage-soft/80 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-52 -left-40 h-[32rem] w-[32rem] rounded-full bg-mist blur-3xl" />
      <Sprig className="sway pointer-events-none absolute -left-6 bottom-6 hidden h-[16rem] w-auto opacity-[0.16] lg:block" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 grid-cols-[minmax(0,1fr)] lg:grid-cols-[1.12fr_0.88fr] lg:gap-14 lg:px-12">
        <div>
          <div className="rise" style={{ ["--d" as string]: "80ms" }}>
            <Eyebrow>Psicoterapia humanista existencial</Eyebrow>
          </div>

          <h1
            className="rise mt-5 font-display text-[clamp(2.45rem,min(5.6vw,9svh),4.9rem)] font-medium leading-[1.02] tracking-tight text-ink"
            style={{ ["--d" as string]: "200ms" }}
          >
            Um espaço para você <em className="font-normal italic text-moss">se escutar,</em> escolher e recomeçar.
          </h1>

          <p
            className="rise mt-6 max-w-xl text-[1.04rem] leading-relaxed text-ink/80 sm:text-[1.08rem]"
            style={{ ["--d" as string]: "340ms" }}
          >
            {heroText}
          </p>

          <div
            className="rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ ["--d" as string]: "460ms" }}
          >
            <WhatsButton />
            <Button href="#abordagem" variant="ghost">
              Conheça a abordagem
            </Button>
          </div>

          <ul
            className="rise mt-9 flex flex-wrap gap-x-7 gap-y-2.5 text-[0.9rem] text-olive"
            style={{ ["--d" as string]: "580ms" }}
          >
            {["Online para todo o Brasil", `Presencial em ${clinic.city.split(",")[0]}`, "Adolescentes e adultos"].map(
              (t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-sage-dark" />
                  {t}
                </li>
              ),
            )}
          </ul>
        </div>

        {/* foto em arco */}
        <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
          <div
            className="relative mx-auto h-[clamp(15rem,54svh,40rem)] lg:h-[clamp(19rem,68svh,40rem)]"
            style={{ aspectRatio: "4 / 5", maxWidth: "100%" }}
          >
            <div className="absolute -right-5 top-8 h-full w-full rounded-t-full rounded-b-[1.75rem] bg-sage-soft" />
            <div className="arch-in absolute inset-0 overflow-hidden rounded-t-full rounded-b-[1.75rem] bg-mist">
              <img
                src="/img/caroline.webp"
                width={691}
                height={691}
                alt={`${clinic.name}, psicóloga em ${clinic.city.split(",")[0]} e online`}
                className="h-full w-full object-cover object-[42%_22%]"
                fetchPriority="high"
              />
            </div>

            <div
              className="rise absolute -bottom-4 right-1 z-20 flex items-center gap-3 rounded-2xl bg-cream/95 px-4 py-3 shadow-[0_14px_40px_-18px_rgba(52,54,43,0.45)] backdrop-blur sm:-right-6"
              style={{ ["--d" as string]: "900ms" }}
            >
              <img src="/img/arvore.webp" width={331} height={340} alt="" className="h-9 w-auto" />
              <span className="leading-tight">
                <span className="block font-display text-lg font-medium">{clinic.name}</span>
                <span className="block text-[0.68rem] uppercase tracking-[0.18em] text-olive">{clinic.crp}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <Dots className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:inline-flex" />
    </section>
  );
}
