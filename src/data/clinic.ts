// Tudo o que aparece no site (textos, links, números) fica aqui.
// Para trocar um dado, edite só este arquivo.

export const clinic = {
  name: "Caroline Bortoletto",
  firstName: "Caroline",
  role: "Psicóloga",
  crp: "CRP 06/130614",
  approach: "Humanista Existencial Fenomenológica",

  // WhatsApp (mesmo número do Doctoralia)
  whatsapp: "5511973437082",
  whatsappDisplay: "(11) 97343-7082",
  whatsappMessage:
    "Olá, Caroline! Vim pelo seu site e gostaria de agendar uma conversa.",

  doctoralia: "https://www.doctoralia.com.br/perfil/caroline-bortoletto",

  // Presencial
  place: "Clínica Repensare",
  city: "Sorocaba, SP",
  // PENDENTE: a Caroline vai enviar o endereço. Enquanto estiver vazio,
  // o site mostra "endereço enviado ao agendar".
  address: "",
  // Endereço oficial do site (usado nos dados estruturados)
  siteUrl: "https://www.carolinebortoletto.com.br",
};

export const waLink = (msg: string = clinic.whatsappMessage) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(msg)}`;

export const nav = [
  { href: "#abordagem", label: "Abordagem" },
  { href: "#temas", label: "Temas" },
  { href: "#sobre", label: "Sobre" },
  { href: "#atendimento", label: "Atendimento" },
  { href: "#duvidas", label: "Dúvidas" },
];

// Texto da Caroline (primeiro parágrafo do e-mail dela)
export const heroText =
  "Trabalho com a abordagem Humanista Existencial Fenomenológica, que olha para o “aqui e agora”, para os sentidos que você dá às suas experiências e para a sua responsabilidade na criação de caminhos mais autênticos de viver.";

export const pullQuote =
  "Você possui recursos internos e um grande potencial de crescimento, independentemente da angústia que esteja enfrentando hoje.";

// Texto enviado pela Caroline em 03/12/2026 (o "Oi, eu sou a Caroline." já é o título da seção)
export const aboutText = [
  "Sou psicóloga e acompanho adolescentes e adultos em seus processos de autoconhecimento, desenvolvimento emocional e transformação pessoal. Atendo online, para todo o Brasil, e presencialmente em Sorocaba.",
  "Acredito que cada pessoa carrega uma história única e que o processo terapêutico é um espaço de encontro, acolhimento e construção de novas possibilidades. Meu trabalho é pautado na abordagem Humanista-Existencial, que considera a singularidade de cada indivíduo, sua liberdade, suas escolhas e sua capacidade de construir novos caminhos.",
  "Na relação terapêutica, busco estar presente de forma genuína, com escuta, sensibilidade e respeito ao tempo de cada pessoa. Caminhamos juntos na compreensão de suas experiências, na identificação de padrões e na construção de uma relação mais consciente e autêntica consigo mesma.",
  "Também compreendo que o cuidado com a saúde emocional não acontece de forma isolada. Corpo, mente e estilo de vida estão profundamente conectados. Por isso, valorizo um olhar integrativo sobre a saúde, considerando aspectos como sono, alimentação, movimento e as escolhas cotidianas que participam da nossa qualidade de vida.",
  "Mais do que buscar respostas prontas, meu propósito é oferecer um espaço onde você possa se reconhecer, ampliar sua consciência e encontrar maneiras mais livres e significativas de viver.",
];

// "Juntos, vamos trabalhar para que você:"
export const journey = [
  {
    title: "Se aproprie das suas escolhas",
    text: "Assumindo o que decide viver e aprendendo a lidar com a angústia do que precisa ser deixado para trás.",
  },
  {
    title: "Enfrente as incertezas da vida",
    text: "Acolhendo mudanças, perdas e a finitude, compreendendo que estamos em constante transformação e em troca contínua com o mundo e com as pessoas.",
  },
  {
    title: "Desconstrua padrões",
    text: "Questionando o que foi imposto pela cultura, sociedade ou família, para abrir espaço à construção da sua própria subjetividade.",
  },
  {
    title: "Ressignifique sua história",
    text: "Desenvolvendo um olhar acolhedor para o seu passado, enxergando-o como fonte de aprendizado, e não de culpa.",
  },
];

export const toolsText =
  "Além desse mergulho profundo, meu objetivo é oferecer ferramentas práticas de autorregulação física e emocional para os momentos em que você sentir que saiu do eixo. Todo o processo é focado no fortalecimento da sua autoestima e do seu autocuidado.";

// Texto final aprovado pela Caroline (30/11/2026)
export const themes = [
  {
    title: "Crises e angústias existenciais",
    text: "Sensação de vazio, falta de propósito, dúvidas sobre quem se é e o desejo de viver de forma mais autêntica.",
  },
  {
    title: "Relacionamentos e terapia de casal",
    text: "Conflitos a dois, insegurança nas relações e construção de conexões mais saudáveis.",
  },
  {
    title: "Ansiedade e sobrecarga",
    text: "Medos, preocupações e angústias, sobre passado, presente ou futuro.",
  },
  {
    title: "Autoconhecimento e escolhas",
    text: "Buscar entender seus padrões, fortalecer seus recursos internos e assumir as rédeas da própria história.",
  },
  {
    title: "Transições de vida e recomeços",
    text: "Mudanças de fase, carreira, fim de ciclos ou medo de tomar decisões importantes. Abertura e fechamento de ciclos.",
  },
  {
    title: "Autoestima e autocrítica",
    text: "Cobrança excessiva, sensação de insuficiência ou dificuldade de se aceitar.",
  },
  {
    title: "Depressão e oscilações de humor",
    text: "Vida sem propósito, instabilidade emocional.",
  },
  {
    title: "Luto, perdas e separações",
    text: "Rupturas amorosas e processos de elaboração de perdas.",
  },
  {
    title: "Compulsões",
    text: "Vícios em geral: comida, álcool, jogos, pornografia, substâncias ilícitas.",
  },
  {
    title: "Transtornos alimentares",
    text: "Anorexia, bulimia, o “comer emocional” e distorção de imagem.",
  },
];

export const steps = [
  {
    title: "Você me chama",
    text: "Uma mensagem no WhatsApp contando, do seu jeito, o que você busca. Eu respondo e combinamos dia, horário e formato.",
  },
  {
    title: "Primeira sessão",
    text: "Um encontro para nos conhecermos e para você contar o que te trouxe até aqui, no seu ritmo.",
  },
  {
    title: "Caminhamos juntos",
    text: "Sessões com continuidade, ferramentas práticas para os dias difíceis e escolhas cada vez mais conscientes.",
  },
];

// Opiniões verificadas do perfil dela no Doctoralia (só nome/inicial)
export const reviews = [
  {
    who: "Beatriz",
    text: "Soube me acessar de maneira profunda e me ajudar muito no meu processo de autoconhecimento e melhora na ansiedade. Muito ética, extremamente profissional e uma pessoa incrível, que te acolhe muito em todo o processo.",
  },
  {
    who: "Nicole B.",
    text: "Explica tudo de uma forma que consigo entender e sempre me escuta e me entende sem julgamentos. É muito inteligente, atenciosa e uma profissional incrível.",
  },
  {
    who: "Deborah",
    text: "Uma sessão que, ao mesmo tempo que é profunda, com seu profissionalismo deixa leve, com troca de ideias que nos faz ficar refletindo, guiando nossos pensamentos.",
  },
  {
    who: "I. J. M.",
    text: "Ela escuta com atenção, faz a gente se sentir à vontade para falar. Mesmo sendo um atendimento online, consigo sentir uma energia muito boa durante as sessões. Ela cria um ambiente seguro e confortável, sem julgamentos.",
  },
  {
    who: "Bruno C.",
    text: "Profissional extremamente competente e, acima de tudo, conduz o processo com humanidade.",
  },
  {
    who: "T. N.",
    text: "Me sinto acolhida, ouvida e compreendida durante todo o processo. As sessões têm me ajudado a enxergar situações com mais clareza e a desenvolver ferramentas para lidar melhor com meus desafios.",
  },
];

export const faq = [
  {
    q: "O atendimento é online ou presencial?",
    a: "Os dois. Online, por vídeo, de onde você estiver, e presencial na Clínica Repensare, em Sorocaba. Na primeira conversa combinamos o formato que fizer mais sentido para você.",
  },
  {
    q: "Para quem é a terapia?",
    a: "Para adolescentes e adultos, em atendimento individual, e também para casais, na terapia de casal online.",
  },
  {
    q: "O que é a abordagem Humanista Existencial Fenomenológica?",
    a: "É uma forma de fazer psicoterapia que olha para o aqui e agora, para os sentidos que você dá às suas experiências e para a sua responsabilidade na criação de caminhos mais autênticos de viver. Você não é visto como alguém a ser consertado, e sim como alguém com recursos internos e potencial de crescimento.",
  },
  {
    q: "Terapia é só para quem está em crise?",
    a: "Não. Muita gente chega por angústia, mas também por querer se conhecer melhor, tomar decisões ou recomeçar. Não existe motivo pequeno demais para cuidar de si.",
  },
  {
    q: "Quanto tempo dura o processo?",
    a: "Não existe prazo fixo. O processo segue o ritmo de cada pessoa, e ao longo das sessões reavaliamos o caminho juntos.",
  },
  {
    q: "Como funcionam valores e pagamento?",
    a: "Os valores eu passo pelo WhatsApp. O pagamento é por Pix ou transferência bancária. O atendimento é particular, não trabalho com convênios.",
  },
];
