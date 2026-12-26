export type CaseSlug = "erick-tattoo" | "advocacia-digital" | "odontohub";

type Feature = { title: string; description: string };
type Narrative = {
  heading: string;
  intro: string;
  features: [Feature, Feature, Feature];
  technology: string;
};

type CaseStudy = {
  stack: string;
  pt: Narrative;
  en: Narrative;
};

export const CASE_STUDIES: Record<CaseSlug, CaseStudy> = {
  "erick-tattoo": {
    stack: "React · TypeScript · Vite · Motion",
    pt: {
      heading: "Do primeiro olhar ao pedido de orçamento.",
      intro: "Um site pensado para valorizar a identidade de Erick, inspirar quem procura uma tatuagem e facilitar a conversa com o artista.",
      features: [
        { title: "Uma marca que se destaca", description: "Fotografia, tipografia e uma composição autoral transmitem o estilo do tatuador desde a primeira visita." },
        { title: "Trabalhos que falam por si", description: "Uma galeria por trabalhos e técnicas permite explorar os detalhes das tatuagens, inclusive pelo celular." },
        { title: "Contato sem complicação", description: "Um formulário guiado reúne a ideia do cliente e prepara uma mensagem para o WhatsApp do artista." },
      ],
      technology: "O site combina uma estrutura preparada para buscadores, um layout adaptável e animações discretas, com ferramentas que facilitam futuras melhorias.",
    },
    en: {
      heading: "From the first impression to a quote request.",
      intro: "A website designed to highlight Erick’s identity, inspire people looking for a tattoo and make it easy to start a conversation with the artist.",
      features: [
        { title: "A brand that stands out", description: "Photography, typography and a distinctive composition communicate the artist’s style from the first visit." },
        { title: "Work that speaks for itself", description: "A gallery of tattoo work and techniques lets visitors explore the details, including on mobile." },
        { title: "Contact made easy", description: "A guided form gathers the client’s idea and prepares a WhatsApp message for the artist." },
      ],
      technology: "The site combines a search-engine-friendly structure, an adaptable layout and subtle animations, using tools that support future improvements.",
    },
  },
  "advocacia-digital": {
    stack: "Astro · TypeScript · Tailwind CSS",
    pt: {
      heading: "Uma presença profissional que inspira confiança.",
      intro: "Este conceito mostra como um site institucional pode apresentar serviços, pessoas e conteúdos de forma clara, ajudando o visitante a entender o negócio antes de entrar em contato.",
      features: [
        { title: "Serviços fáceis de encontrar", description: "Cada área tem seu próprio espaço, com informações organizadas e caminhos para conhecer assuntos relacionados." },
        { title: "Identidade visual profissional", description: "Cores sóbrias e tipografia editorial dão unidade à apresentação, com leitura confortável no computador e no celular." },
        { title: "Um próximo passo claro", description: "O conceito de formulário mostra como orientar o visitante no preenchimento de uma solicitação." },
      ],
      technology: "A organização do conteúdo em páginas leves e componentes consistentes facilita a navegação, a leitura e a inclusão de novos serviços ou artigos.",
    },
    en: {
      heading: "A professional presence that inspires confidence.",
      intro: "This concept shows how an institutional website can present services, people and content clearly, helping visitors understand a business before getting in touch.",
      features: [
        { title: "Services that are easy to find", description: "Each practice area has its own space, with organised information and links to related topics." },
        { title: "A professional visual identity", description: "Understated colours and editorial typography connect the presentation, with comfortable reading on desktop and mobile." },
        { title: "A clear next step", description: "The form concept demonstrates how visitors can be guided through an enquiry." },
      ],
      technology: "Organising content into lightweight pages and consistent components makes it easier to navigate, read and add new services or articles.",
    },
  },
  "odontohub": {
    stack: "Next.js · React · TypeScript · Tailwind CSS",
    pt: {
      heading: "Mais clareza para organizar o dia a dia.",
      intro: "Um conceito de sistema sob medida para mostrar como uma clínica pode reunir informações e simplificar a navegação entre as principais atividades da equipe.",
      features: [
        { title: "Agenda em um só lugar", description: "Diferentes visualizações ajudam a consultar os horários e entender a programação do dia, da semana ou do mês." },
        { title: "Informações ao alcance", description: "Busca de pacientes, histórico e telas de atendimento ilustram como organizar o contexto de cada consulta." },
        { title: "A cara de cada clínica", description: "Opções de cores e temas permitem experimentar uma interface com a identidade visual do negócio." },
      ],
      technology: "A estrutura modular permite construir telas interativas e adaptáveis, com espaço para desenvolver novos recursos e integrações conforme as necessidades do negócio.",
    },
    en: {
      heading: "More clarity for everyday work.",
      intro: "A custom software concept showing how a clinic could bring information together and make it easier for staff to navigate between their main activities.",
      features: [
        { title: "Scheduling in one place", description: "Different views help staff consult appointment times and understand the schedule for a day, week or month." },
        { title: "Information within reach", description: "Patient search, history and appointment screens illustrate how information for each visit could be organised." },
        { title: "A look for each clinic", description: "Colour and theme options let visitors explore an interface that reflects the business’s visual identity." },
      ],
      technology: "A modular structure supports interactive, adaptable screens, with room to develop new features and integrations around the needs of the business.",
    },
  },
};
