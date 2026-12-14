// Usado só no build (scripts/prerender.mjs): gera o HTML da página e os dados estruturados.
import { renderToString } from "react-dom/server";
import App from "./App";
import { clinic, faq, themes } from "./data/clinic";

export function render() {
  return renderToString(<App />);
}

// Dados estruturados (schema.org) montados a partir do mesmo conteúdo que aparece na tela
export function jsonLd() {
  const url = `${clinic.siteUrl}/`;
  const id = (nome: string) => `${url}#${nome}`;
  const cidade = clinic.city.split(",")[0];
  const telefone = `+${clinic.whatsapp}`;
  const foto = `${url}img/caroline.webp`;
  const servico = (name: string) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } });

  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": id("website"), url, name: clinic.name, inLanguage: "pt-BR" },
      {
        "@type": "WebPage",
        "@id": id("pagina"),
        url,
        name: `${clinic.name} | Psicóloga em ${cidade} e Online`,
        isPartOf: { "@id": id("website") },
        about: { "@id": id("consultorio") },
        inLanguage: "pt-BR",
        dateModified: "2026-12-14",
      },
      {
        "@type": "Person",
        "@id": id("caroline"),
        name: clinic.name,
        jobTitle: clinic.role,
        url,
        image: foto,
        identifier: { "@type": "PropertyValue", propertyID: "CRP", value: clinic.crp.replace("CRP ", "") },
        knowsAbout: [`Abordagem ${clinic.approach}`, ...themes.map((t) => t.title)],
        sameAs: [clinic.doctoralia],
        worksFor: { "@id": id("consultorio") },
      },
      {
        "@type": "ProfessionalService",
        "@id": id("consultorio"),
        name: `${clinic.name}, ${clinic.role}`,
        url,
        image: `${url}img/og.jpg`,
        logo: `${url}favicon.png`,
        telephone: telefone,
        address: { "@type": "PostalAddress", addressLocality: cidade, addressRegion: "SP", addressCountry: "BR" },
        areaServed: [
          { "@type": "City", name: cidade },
          { "@type": "Country", name: "Brasil" },
        ],
        paymentAccepted: "Pix, transferência bancária",
        founder: { "@id": id("caroline") },
        sameAs: [clinic.doctoralia],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Atendimentos",
          itemListElement: [
            servico("Psicoterapia online"),
            servico(`Psicoterapia presencial em ${cidade}`),
            servico("Terapia de casal online"),
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": id("faq"),
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}
