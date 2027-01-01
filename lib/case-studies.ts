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
      intro: "Antes de marcar uma sessão, quem procura um tatuador quer ver de perto o acabamento de cada peça. Foi por aí que começamos o site do Erick.",
      features: [
        { title: "Detalhes que dá para ampliar", description: "Com o fundo claro ou escuro, você pode girar a galeria 3D e ampliar cada foto para ver os fios da juba do leão ou o traço de cada letra." },
        { title: "Nos bastidores das parcerias", description: "Menor Índio, Gaabmonte e Menor Sorriso têm um álbum cada. Basta escolher um nome para ver a sessão em vídeo, comparar com as fotos da tatuagem pronta e acessar o perfil da parceria no Instagram." },
        { title: "Orçamento pelo WhatsApp", description: "O visitante descreve a ideia, o tamanho e o local da tatuagem. O site prepara a mensagem para ele revisar e enviar pelo WhatsApp." },
      ],
      technology: "As fotos foram otimizadas para a web. Os vídeos só carregam quando o visitante aperta o play, para poupar dados de quem navega pelo celular. Mantivemos tudo em uma página, com perguntas frequentes, descrição das fotos, sitemap de imagens e dados estruturados que ajudam os buscadores a entender o trabalho do Erick e onde ele atende.",
    },
    en: {
      heading: "From the first impression to a quote request.",
      intro: "Before booking a session, people want a close look at the artist’s work. That was our starting point for Erick’s website.",
      features: [
        { title: "A closer look at the details", description: "In light or dark mode, visitors can spin the 3D gallery and zoom in to see individual hairs in the lion’s mane or the curves of each letter." },
        { title: "Behind the scenes with Erick", description: "Menor Índio, Gaabmonte and Menor Sorriso each have an album. Choose a name to watch the session, compare the photos of the finished tattoo and visit the partner’s Instagram profile." },
        { title: "A useful first message", description: "Visitors describe the idea, size and placement. The site prepares a message for them to review and send via WhatsApp." },
      ],
      technology: "Photos are optimized for the web. Videos only load when visitors press play, saving mobile data. We kept everything on one page, with frequently asked questions, image descriptions, an image sitemap and structured data to help search engines understand Erick’s work and his studio location.",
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
