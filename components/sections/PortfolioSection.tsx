
import { createTranslator, localizedHref, type Locale } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BASE_PATH } from "@/lib/constants";
import { ADVOCACIA_DIGITAL, ERICK_TATTOO, ODONTOHUB } from "@/lib/portfolio";

const projects = [
  { ...ADVOCACIA_DIGITAL, mobile: true, width: 1425, height: 940, alt: "Captura real da abertura da Advocacia Digital, com fundo claro, tipografia editorial e aviso de projeto demonstrativo.", note: "Conceito de escritório fictício. Perfis e textos ilustrativos; formulário com simulação local, sem envio de dados." },
  { ...ERICK_TATTOO, mobile: false, alt: "Captura da abertura do site Erick Tattoo no computador" },
  { ...ODONTOHUB, mobile: true, width: 1425, height: 940, alt: "Visão geral real do projeto demonstrativo OdontoHub, com agenda e indicadores fictícios.", note: "Desenvolvimento interno com dados fictícios. Uma demonstração de interface e personalização." },
];

export function PortfolioSection({ locale = "pt" }: { locale?: Locale } = {}) {
  const t = createTranslator(locale);
  return (
    <section id="portfolio" className="home-light home-portfolio py-16 md:py-24">
      <div className="container-custom">
        <div className="max-w-2xl mb-10">
          <span className="badge mb-4">{t("Feito pela nossa equipe")}</span>
          <h2 className="font-sora font-bold text-3xl md:text-4xl lg:text-5xl mb-4">{t("Conheça o cuidado ")}<span className="text-gradient">{t("na prática.")}</span></h2>
          <p className="text-gray-300 text-base md:text-lg">{t("Explore projetos publicados e demonstrativos criados pela nossa equipe.")}</p>
        </div>
        <div className="portfolio-grid">
          {projects.map((project) => (
            <Link key={project.href} href={localizedHref(project.href, locale)} className="work-card" aria-label={t(project.mobile ? `Conhecer o projeto demonstrativo ${project.title}` : `Conhecer o projeto ${project.title}`)}>
              <div className={project.mobile ? "work-art" : "work-art work-art--single"}>
                <div className="work-desktop"><Image src={`${BASE_PATH}${project.cover}`} alt={t(project.alt)} width={project.width} height={project.height} sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw" /></div>
                {project.mobile && <div className="work-phone"><Image src={`${BASE_PATH}${project.cover.replace("visao-geral.webp", "mobile.webp")}`} alt="" width={375} height={812} sizes="100px" /></div>}
              </div>
              <div className="work-meta"><span>{t(project.category)}</span><h3>{t(project.title)}<ArrowRight size={20} aria-hidden="true" /></h3></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
