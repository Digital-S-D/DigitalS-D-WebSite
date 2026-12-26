export type CaseSlug = "erick-tattoo" | "advocacia-digital" | "odontohub";
type Narrative = {
  subtitle: string; audience: string; problem: string; role: string;
  decisions: string[]; delivery: string; evidence: string; limits: string;
};
type CaseStudy = {
  title: string; service: string; stack: string;
  repository?: string; demo?: string; website?: string;
  cover: string; pt: Narrative; en: Narrative;
};

const teamPt = "Trabalho da equipe Digital S&D, fundada por Álvaro Marinho e Arthur Leite. Álvaro participa da SD como fundador; não atribuímos toda a implementação individualmente. A apresentação reúne o trabalho da equipe e as verificações desta versão.";
const teamEn = "A Digital S&D team project. Álvaro Marinho and Arthur Leite are founders; Álvaro’s role as a founder does not establish sole authorship of the implementation. This case presents the team’s work and the checks performed on this version.";

export const CASE_STUDIES: Record<CaseSlug, CaseStudy> = {
  "erick-tattoo": {
    "title": "Erick Tattoo",
    "service": "Landing Page",
    "stack": "React · TypeScript · Vite · Motion",
    "website": "https://ericktatoo.pages.dev/",
    "cover": "/images/portfolio/erick-tattoo/visao-geral.webp",
    "pt": {
      "subtitle": "Uma identidade autoral e um caminho direto para o agendamento.",
      "audience": "Público: pessoas interessadas em conhecer os trabalhos do tatuador e solicitar um orçamento para sua próxima tatuagem.",
      "problem": "Como valorizar os trabalhos do artista, apresentar seu estilo e facilitar o primeiro contato em uma única página?",
      "role": "Trabalho da equipe Digital S&D, fundada por Álvaro Marinho e Arthur Leite. A página publicada identifica a equipe como responsável pelo desenvolvimento.",
      "decisions": [
        "Composição editorial com nome em destaque, retrato em preto e branco e tipografia expressiva.",
        "Galeria organizada por trabalhos e técnicas, com ampliação das fotografias.",
        "Formulário em quatro etapas que reúne os detalhes da solicitação e encaminha a mensagem pelo WhatsApp.",
        "React, TypeScript e Vite organizam a interface responsiva; a geração estática apresenta o conteúdo aos buscadores."
      ],
      "delivery": "Landing page publicada com apresentação do artista, portfólio, informações sobre as técnicas, formulário de solicitação e canais de contato.",
      "evidence": "A página publicada foi conferida no navegador; as capturas da abertura e da galeria documentam a interface em funcionamento. A estrutura do formulário e do encaminhamento pelo WhatsApp foi conferida no código.",
      "limits": "O formulário prepara a mensagem no navegador e abre o WhatsApp. Não há armazenamento de solicitações em banco próprio; não apresentamos métricas de conversão ou resultados comerciais não verificados."
    },
    "en": {
      "subtitle": "A distinctive visual identity and a direct path to booking.",
      "audience": "Audience: people interested in exploring the tattoo artist’s work and requesting a quote for their next tattoo.",
      "problem": "How can one page showcase the artist’s work and style while making initial contact easier?",
      "role": "A Digital S&D team project, founded by Álvaro Marinho and Arthur Leite. The published page credits the team for development.",
      "decisions": [
        "An editorial composition featuring the artist’s name, a black-and-white portrait and expressive typography.",
        "A gallery organised by work and technique, with expandable photographs.",
        "A four-step request form gathers details and prepares a WhatsApp message.",
        "React, TypeScript and Vite organise the responsive interface; static generation makes content available to search engines."
      ],
      "delivery": "A published landing page featuring the artist, portfolio, techniques, request form and contact channels.",
      "evidence": "The published page was checked in the browser; screenshots of the opening and gallery document the interface in use. The form structure and WhatsApp handoff were checked in the source code.",
      "limits": "The form prepares a message in the browser and opens WhatsApp. Requests are not stored in a dedicated database; no unverified conversion metrics or commercial results are claimed."
    }
  },
  "advocacia-digital": {
    title: "Advocacia Digital", service: "Site Institucional", stack: "Astro · TypeScript · Tailwind CSS",
    repository: "https://github.com/Digital-S-D/advocacia-digital",
    cover: "/images/portfolio/advocacia-digital/visao-geral.webp",
    pt: {
      subtitle: "Serviços, equipe e conteúdo editorial em uma navegação coerente.",
      audience: "Público proposto: visitantes de um site de serviços profissionais que precisam entender áreas, pessoas e informações relacionadas.",
      problem: "Como dar clareza a uma apresentação institucional com várias áreas e conteúdos? O conceito explora navegação, hierarquia editorial e um caminho até o contato, sem representar um escritório em operação.",
      role: teamPt,
      decisions: ["Astro gera 26 páginas estáticas, com conteúdo e tipos centralizados para manutenção.", "Fontes locais e uma identidade editorial organizam textos longos e páginas relacionadas.", "Menu e FAQ podem ser operados por teclado; o formulário leva o foco ao campo inválido.", "A simulação limpa os dados e abre uma confirmação sem valores na URL; os campos ficam bloqueados sem JavaScript."],
      delivery: "Páginas institucionais, seis áreas ilustrativas, perfis fictícios, blog, notícias, FAQ e contato simulado, com apresentação adaptada ao computador e ao celular.",
      evidence: "Astro verificou 33 arquivos sem erros ou avisos; o build exportou 26 páginas e seis testes passaram. Foram conferidos links, recursos, validação, avisos e o contato em execução, sem POST ou valores na URL. Capturas atuais mostram o artefato gerado.",
      limits: "Não é atendimento jurídico, projeto de cliente ou comprovação de credenciais. Sem API, CRM, analytics, CMS ou envio de contatos. A demonstração usa noindex; o caso de portfólio é separado. Para implantação real, conteúdo, credenciais, revisão e recebimento de contatos precisam ser definidos."
    },
    en: {
      subtitle: "Services, people and editorial content with a coherent navigation structure.",
      audience: "Proposed audience: professional-services website visitors who need to understand services, people and related information.",
      problem: "How can a multi-page institutional website remain easy to navigate? This concept explores content hierarchy, related pages and an enquiry journey without presenting an operating law firm.",
      role: teamEn,
      decisions: ["Astro generates 26 static pages from centralised content and types.", "Bundled fonts and an editorial visual identity support long-form content and related pages.", "Keyboard-operable navigation and FAQ accompany form errors that move focus to the relevant field.", "The form clears its values before a local confirmation page; without JavaScript, fields remain disabled."],
      delivery: "Institutional pages, six illustrative practice areas, fictional profiles, blog, news, FAQ and a simulated enquiry form, adapted to desktop and mobile.",
      evidence: "Astro checked 33 files with no errors or warnings. The build generated 26 pages and six tests passed. Links, assets, validation and demo notices were checked; the running enquiry flow completed without a POST or field values in the URL. Screenshots show the current built site.",
      limits: "No legal service, client deployment or professional credentials are claimed. There is no API, CRM, analytics, CMS or enquiry delivery. Demo pages use noindex; this portfolio case is separate. Real deployment requires authorised content and credentials, suitable review and confirmed enquiry delivery."
    }
  },
  "odontohub": {
    title: "OdontoHub", service: "Sistema Web personalizado", stack: "Next.js · React · TypeScript · Tailwind CSS",
    cover: "/images/portfolio/odontohub/visao-geral.webp",
    pt: {
      subtitle: "Interfaces para explorar a rotina de agenda e pacientes.",
      audience: "Público proposto: profissionais de clínicas que precisam consultar agenda, contexto do paciente e configurações em uma navegação comum.",
      problem: "Como aproximar o panorama do dia e os detalhes do atendimento? O projeto explora essa experiência com dados fictícios; não é uma implantação clínica ou prontuário de produção.",
      role: teamPt,
      decisions: ["Rotas Next.js e componentes React separam visão geral, pacientes, agenda e configurações.", "A agenda demonstra quatro visualizações, intervalos e bloqueio de conflitos com estado local.", "Aparência usa seis cores e três temas; somente cor e tema persistem no navegador.", "O aviso e a documentação distinguem modelos Prisma e dependências de um backend efetivamente conectado."],
      delivery: "Interfaces navegáveis, lista e busca de pacientes fictícios, odontograma, anamnese local, agenda e configurações. Os números financeiros são indicadores ilustrativos; esta versão não implementa um módulo de movimentações.",
      evidence: "Lint sem avisos, quatro testes de formatação/busca e build com TypeScript passaram. Em execução: navegação e busca, odontograma, agendamento, rejeição de conflito e descarte após reload. Cor e tema permaneceram após reload. Capturas desktop e mobile documentam essa versão.",
      limits: "Código privado. Sem login, proteção por usuário, banco ou API de dados conectados. O detalhe de diferentes IDs usa o mesmo paciente de exemplo. Agenda, prontuário e ajustes de negócio são transitórios; horários nas configurações não alteram a agenda. Não há pagamentos ou comprovação de segurança e conformidade clínica de produção."
    },
    en: {
      subtitle: "Interfaces that explore scheduling and patient workflows.",
      audience: "Proposed audience: practice staff who need to move between appointments, patient context and settings.",
      problem: "How can a daily overview connect to the details of an appointment? The project explores that experience with fictional data, rather than delivering a production clinical record system.",
      role: teamEn,
      decisions: ["Next.js routes and React components separate overview, patients, scheduling and settings.", "The schedule demonstrates four views, time slots and overlap prevention using page state.", "Six colours and three themes can be tried; only colour and theme persist in the browser.", "Visible notices and documentation distinguish Prisma models and dependencies from an implemented backend."],
      delivery: "Navigable interfaces, mock patient search, odontogram, local anamnesis, scheduling and settings. Financial figures are illustrative indicators; this version has no integrated transaction module.",
      evidence: "Lint with no warnings, four formatting/search tests and a build with TypeScript validation passed. Running checks covered navigation/search, odontogram, appointment creation, conflict rejection and loss of appointments on reload. Colour and theme survived reload. Current screenshots cover desktop and mobile.",
      limits: "Source remains private. No login, user-specific route protection, connected database or data API is implemented. Different patient IDs resolve to the same fixture. Business changes live in page state; opening-hour settings do not update the schedule. There is no payment processing or demonstrated production clinical compliance."
    }
  }
};
