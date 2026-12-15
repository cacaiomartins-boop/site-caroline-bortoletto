import { useEffect, useState } from "react";
import {
  aboutText,
  clinic,
  faq,
  journey,
  pullQuote,
  reviews,
  steps,
  themes,
  toolsText,
  waLink,
} from "../data/clinic";
import { Dots, Eyebrow, Sprig, WhatsButton, WhatsIcon, WordReveal } from "./ui";

const wrap = "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12";
const h2 =
  "font-display text-[clamp(2.1rem,4.4vw,3.6rem)] font-medium leading-[1.06] tracking-tight";

const stag = (i: number, step = 90) => ({ ["--d" as string]: `${i * step}ms` });

/* ------------------------------------------------------------------ */
/* Abordagem (pêssego): frase que acende ao rolar                      */
/* ------------------------------------------------------------------ */
export function Approach() {
  return (
    <section id="abordagem" className="relative overflow-hidden bg-olive-deep py-24 text-cream sm:py-32">
      <Sprig color="var(--color-mist)" className="pointer-events-none absolute -right-8 top-10 hidden h-[22rem] w-auto opacity-[0.12] md:block" />
      <div className={`${wrap} relative`}>
        <div className="reveal">
          <Eyebrow light as="h2">A abordagem</Eyebrow>
        </div>
        <WordReveal
          text={pullQuote}
          className="mt-8 max-w-5xl font-display text-[clamp(1.9rem,4.4vw,3.7rem)] font-medium leading-[1.14] tracking-tight"
        />
        <div className="reveal mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-cream/75" style={stag(1)}>
          <Dots />
          <p className="max-w-xl text-[1.02rem] leading-relaxed">
            Uma psicoterapia que olha para o que você vive agora, para o sentido que dá às suas experiências e para o
            caminho que quer construir.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Juntos, vamos trabalhar para que você                               */
/* ------------------------------------------------------------------ */
export function Journey() {
  return (
    <section id="caminho" className="relative py-24 sm:py-32">
      <div className={wrap}>
        <div className="grid gap-12 grid-cols-[minmax(0,1fr)] lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="reveal">
              <Eyebrow>O processo</Eyebrow>
            </div>
            <h2 className={`${h2} reveal mt-5`} style={stag(1)}>
              Juntos, vamos trabalhar para que você:
            </h2>
            <p className="reveal mt-6 max-w-sm text-ink/75" style={stag(2)}>
              Quatro movimentos que se repetem, cada um no seu tempo, ao longo da terapia.
            </p>
          </div>

          <ol className="divide-y divide-olive/20 border-y border-olive/20">
            {journey.map((j, i) => (
              <li key={j.title} className="reveal group grid gap-3 py-8 sm:grid-cols-[4.5rem_1fr] sm:gap-6" style={stag(i, 70)}>
                <span className="font-display text-4xl font-normal italic text-sage-dark transition-transform duration-500 group-hover:translate-x-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-[1.7rem] font-medium leading-tight sm:text-[1.9rem]">{j.title}</h3>
                  <p className="mt-2.5 max-w-xl text-ink/75">{j.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Temas (10 itens, texto final da Caroline)                           */
/* ------------------------------------------------------------------ */
export function Themes() {
  return (
    <section id="temas" className="relative bg-cream pb-24 pt-8 sm:pb-32">
      <div className={wrap}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="reveal">
              <Eyebrow>Temas</Eyebrow>
            </div>
            <h2 className={`${h2} reveal mt-5`} style={stag(1)}>
              Temas em que <em className="font-normal italic text-moss">posso ajudar</em>
            </h2>
          </div>
        </div>

        <ol className="mt-14 grid gap-x-14 border-t border-olive/20 md:grid-cols-2">
          {themes.map((t, i) => (
            <li
              key={t.title}
              className="reveal group relative flex gap-5 border-b border-olive/20 py-7 transition-colors duration-500 hover:bg-mist/50 md:px-3"
              style={stag(i % 2, 80)}
            >
              <span className="w-8 shrink-0 pt-1 font-display text-xl italic text-sage-dark">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-[1.5rem] font-medium leading-snug">{t.title}</h3>
                <p className="mt-1.5 text-[0.98rem] leading-relaxed text-ink/75">{t.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Ferramentas práticas (sálvia): círculo que respira                  */
/* ------------------------------------------------------------------ */
export function Tools() {
  const [phase, setPhase] = useState<"Inspire" | "Expire">("Inspire");
  useEffect(() => {
    const id = setInterval(() => setPhase((p) => (p === "Inspire" ? "Expire" : "Inspire")), 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="ferramentas" className="relative overflow-hidden bg-sage py-24 sm:py-32">
      <div className={`${wrap} grid items-center gap-14 grid-cols-[minmax(0,1fr)] lg:grid-cols-[0.9fr_1.1fr] lg:gap-20`}>
        <div className="reveal relative mx-auto grid aspect-square w-full max-w-[22rem] place-items-center">
          <span className="breathe absolute inset-0 rounded-full bg-cream/25" />
          <span className="breathe-slow absolute inset-[12%] rounded-full bg-cream/35" />
          <span className="breathe absolute inset-[26%] rounded-full bg-cream/90 shadow-[0_20px_60px_-20px_rgba(52,54,43,0.5)]" />
          <span className="relative font-display text-[1.7rem] italic text-ink" aria-live="off">
            {phase}…
          </span>
        </div>

        <div className="text-ink">
          <div className="reveal">
            <Eyebrow>No dia a dia</Eyebrow>
          </div>
          <h2 className={`${h2} reveal mt-5`} style={stag(1)}>
            Ferramentas para quando você sentir que saiu do eixo
          </h2>
          <p className="reveal mt-6 max-w-xl text-[1.06rem] leading-relaxed text-ink/90" style={stag(2)}>
            {toolsText}
          </p>
          <ul className="reveal mt-8 flex flex-wrap gap-3" style={stag(3)}>
            {["Autorregulação física", "Autorregulação emocional", "Autoestima", "Autocuidado"].map((t) => (
              <li key={t} className="rounded-full border border-ink/30 bg-cream/40 px-5 py-2 text-[0.9rem] backdrop-blur-sm">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sobre                                                               */
/* ------------------------------------------------------------------ */
export function About() {
  return (
    <section id="sobre" className="relative py-24 sm:py-32">
      <div className={`${wrap} grid items-center gap-14 grid-cols-[minmax(0,1fr)] lg:grid-cols-[0.85fr_1.15fr] lg:gap-24`}>
        <div className="reveal relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -bottom-5 -left-5 h-full w-full rounded-[2rem] bg-mist-deep/70" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-mist">
            <img
              src="/img/caroline-2.webp"
              width={640}
              height={640}
              alt={`Retrato da psicóloga ${clinic.name}`}
              className="h-full w-full object-cover object-[42%_20%]"
              loading="lazy"
            />
          </div>
          <img
            src="/img/arvore.webp"
            width={331}
            height={340}
            loading="lazy"
            alt=""
            className="drift absolute -right-4 -top-6 h-20 w-auto rounded-full bg-cream p-3 shadow-[0_12px_30px_-14px_rgba(52,54,43,0.45)] sm:-right-8"
          />
        </div>

        <div>
          <div className="reveal">
            <Eyebrow>Sobre mim</Eyebrow>
          </div>
          <h2 className={`${h2} reveal mt-5`} style={stag(1)}>
            Oi, eu sou a <em className="font-normal italic text-moss">{clinic.firstName}.</em>
          </h2>
          <div className="mt-7 space-y-5 text-[1.06rem] leading-relaxed text-ink/85">
            {aboutText.map((p, i) => (
              <p key={i} className="reveal" style={stag(i + 2)}>
                {p}
              </p>
            ))}
          </div>

          <dl className="reveal mt-9 grid max-w-lg grid-cols-2 gap-6 border-t border-olive/20 pt-7" style={stag(4)}>
            <div>
              <dt className="text-[0.7rem] uppercase tracking-[0.22em] text-olive">Registro</dt>
              <dd className="mt-1 font-display text-xl">{clinic.crp}</dd>
            </div>
            <div>
              <dt className="text-[0.7rem] uppercase tracking-[0.22em] text-olive">Abordagem</dt>
              <dd className="mt-1 font-display text-xl leading-snug">Humanista Existencial</dd>
            </div>
          </dl>
          <div className="reveal mt-9" style={stag(5)}>
            <WhatsButton variant="ghost">Conversar com a {clinic.firstName}</WhatsButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Atendimento: online e presencial                                    */
/* ------------------------------------------------------------------ */
export function Care() {
  return (
    <section id="atendimento" className="relative bg-sage-soft py-24 sm:py-32">
      <div className={wrap}>
        <div className="max-w-2xl">
          <div className="reveal">
            <Eyebrow>Atendimento</Eyebrow>
          </div>
          <h2 className={`${h2} reveal mt-5`} style={stag(1)}>
            Onde você estiver, <em className="font-normal italic text-moss">ou aqui em Sorocaba.</em>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 grid-cols-[minmax(0,1fr)] lg:grid-cols-2">
          <article className="reveal flex flex-col justify-between rounded-[2rem] bg-cream p-8 sm:p-10">
            <div>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-mist text-moss">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6" aria-hidden="true">
                  <rect x="3" y="6" width="13" height="12" rx="2.5" />
                  <path d="m16 10.5 5-3v9l-5-3" strokeLinejoin="round" />
                </svg>
              </span>
              <h3 className="mt-6 font-display text-3xl font-medium">Online</h3>
              <p className="mt-3 text-ink/75">
                Sessões por vídeo, com a mesma presença e o mesmo cuidado de um encontro no consultório. Para quem mora
                em qualquer lugar do Brasil, ou prefere o conforto de casa.
              </p>
            </div>
            <p className="mt-8 text-[0.78rem] uppercase tracking-[0.2em] text-olive">Todo o Brasil</p>
          </article>

          <article className="reveal overflow-hidden rounded-[2rem] bg-cream" style={stag(1)}>
            <div className="relative h-56 sm:h-64">
              <img
                src="/img/clinica.webp"
                width={716}
                height={451}
                alt={`Sala de atendimento da ${clinic.place}`}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <span className="absolute left-5 top-5 rounded-full bg-cream/95 px-4 py-1.5 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-olive-deep">
                Presencial
              </span>
            </div>
            <div className="p-8 sm:p-10">
              <h3 className="font-display text-3xl font-medium">{clinic.place}</h3>
              <p className="mt-1 text-olive">{clinic.city}</p>
              <p className="mt-3 text-ink/75">
                {clinic.address
                  ? clinic.address
                  : "Um ambiente acolhedor e reservado. O endereço completo é enviado quando a sessão é agendada."}
              </p>
            </div>
          </article>
        </div>

        <p className="reveal mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.95rem] text-olive-deep" style={stag(2)}>
          <span>Atendimento particular</span>
          <span className="hidden h-1 w-1 rounded-full bg-sage-dark sm:block" />
          <span>Pagamento por Pix ou transferência</span>
          <span className="hidden h-1 w-1 rounded-full bg-sage-dark sm:block" />
          <span>Valores combinados pelo WhatsApp</span>
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Como começar                                                        */
/* ------------------------------------------------------------------ */
export function Steps() {
  return (
    <section id="comecar" className="py-24 sm:py-32">
      <div className={wrap}>
        <div className="mx-auto max-w-2xl text-center">
          <div className="reveal flex justify-center">
            <Eyebrow>Como começar</Eyebrow>
          </div>
          <h2 className={`${h2} reveal mt-5`} style={stag(1)}>
            Três passos, <em className="font-normal italic text-moss">sem pressa.</em>
          </h2>
        </div>

        <ol className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          <li aria-hidden="true" className="pointer-events-none absolute left-[16%] right-[16%] top-7 hidden h-px bg-olive/25 md:block" />
          {steps.map((s, i) => (
            <li key={s.title} className="reveal relative text-center" style={stag(i, 120)}>
              <span className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-full border border-olive/30 bg-cream font-display text-2xl italic text-moss">
                {i + 1}
              </span>
              <h3 className="mt-6 font-display text-[1.65rem] font-medium">{s.title}</h3>
              <p className="mx-auto mt-2.5 max-w-xs text-ink/75">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Opiniões (Doctoralia)                                               */
/* ------------------------------------------------------------------ */
export function Reviews() {
  return (
    <section id="avaliacoes" className="relative bg-mist py-24 sm:py-32">
      <div className={wrap}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="reveal">
              <Eyebrow>Opiniões</Eyebrow>
            </div>
            <h2 className={`${h2} reveal mt-5`} style={stag(1)}>
              Quem já passou <em className="font-normal italic text-moss">por aqui</em>
            </h2>
          </div>
          <a
            href={clinic.doctoralia}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal flex items-center gap-3 self-start rounded-full bg-cream px-5 py-3 text-[0.9rem] transition-colors hover:bg-white md:self-auto"
            style={stag(2)}
          >
            <span className="tracking-[0.2em] text-sage-dark" aria-hidden="true">
              ★★★★★
            </span>
            <span>Nota 5,0 no Doctoralia</span>
          </a>
        </div>

        <div className="mt-14 columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6">
          {reviews.map((r, i) => (
            <figure
              key={r.who}
              className="reveal break-inside-avoid rounded-[1.5rem] bg-cream p-7"
              style={stag(i % 3, 100)}
            >
              <span className="font-display text-5xl leading-none text-sage-dark" aria-hidden="true">
                “
              </span>
              <blockquote className="-mt-2 text-[0.98rem] leading-relaxed text-ink/85">{r.text}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 text-[0.85rem] text-olive">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-mist font-display text-base text-moss">
                  {r.who[0]}
                </span>
                {r.who}
                <span className="ml-auto text-[0.7rem] uppercase tracking-[0.16em]">Doctoralia</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Dúvidas                                                             */
/* ------------------------------------------------------------------ */
export function Faq() {
  return (
    <section id="duvidas" className="py-24 sm:py-32">
      <div className={`${wrap} grid gap-12 grid-cols-[minmax(0,1fr)] lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="reveal">
            <Eyebrow>Dúvidas</Eyebrow>
          </div>
          <h2 className={`${h2} reveal mt-5`} style={stag(1)}>
            Perguntas <em className="font-normal italic text-moss">frequentes</em>
          </h2>
          <p className="reveal mt-6 max-w-sm text-ink/75" style={stag(2)}>
            Não achou a sua? Me escreva, vou responder com todo o cuidado.
          </p>
          <div className="reveal mt-7" style={stag(3)}>
            <WhatsButton variant="ghost">Tirar uma dúvida</WhatsButton>
          </div>
        </div>

        <div className="border-t border-olive/20">
          {faq.map((f, i) => (
            <details key={f.q} className="reveal group border-b border-olive/20" style={stag(0)} name="faq" {...(i === 0 ? { open: true } : {})}>
              <summary className="flex items-center justify-between gap-6 py-6 text-left">
                <h3 className="font-display text-[1.45rem] font-medium leading-snug sm:text-[1.6rem]">{f.q}</h3>
                <span className="plus grid h-9 w-9 shrink-0 place-items-center rounded-full border border-olive/35 text-xl text-olive-deep">
                  +
                </span>
              </summary>
              <p className="faq-a max-w-2xl pb-7 text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contato                                                             */
/* ------------------------------------------------------------------ */
export function Contact() {
  return (
    <section id="contato" className="relative overflow-hidden bg-olive-deep py-24 text-cream sm:py-32">
      <Sprig color="var(--color-mist)" className="sway pointer-events-none absolute -left-4 bottom-0 hidden h-[24rem] w-auto opacity-[0.12] md:block" />
      <Sprig color="var(--color-mist)" flip className="sway pointer-events-none absolute -right-4 bottom-0 hidden h-[24rem] w-auto opacity-[0.12] md:block" />
      <div className={`${wrap} relative text-center`}>
        <div className="reveal flex justify-center">
          <Eyebrow light>Vamos conversar</Eyebrow>
        </div>
        <h2
          className="reveal mx-auto mt-6 max-w-3xl font-display text-[clamp(2.2rem,5vw,4.2rem)] font-medium leading-[1.05] tracking-tight"
          style={stag(1)}
        >
          O primeiro passo pode ser <em className="font-normal italic text-mist">uma mensagem.</em>
        </h2>
        <p className="reveal mx-auto mt-6 max-w-xl text-[1.05rem] text-cream/80" style={stag(2)}>
          Conte, do seu jeito, o que te trouxe até aqui. Eu respondo e combinamos o melhor dia, horário e formato.
        </p>
        <div className="reveal mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row" style={stag(3)}>
          <WhatsButton variant="light">Chamar no WhatsApp</WhatsButton>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[1.02rem] text-cream/90 underline decoration-cream/30 underline-offset-[6px] transition-colors hover:text-cream hover:decoration-cream"
          >
            <WhatsIcon className="h-4 w-4" />
            {clinic.whatsappDisplay}
          </a>
        </div>
        <p className="reveal mt-10 text-[0.82rem] uppercase tracking-[0.22em] text-cream/60" style={stag(4)}>
          Online · todo o Brasil &nbsp;|&nbsp; Presencial · {clinic.city}
        </p>
      </div>
    </section>
  );
}

