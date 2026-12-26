
import { createTranslator, localizedHref, type Locale } from "@/lib/i18n";
import CaseProjectDetails from "@/components/sections/CaseProjectDetails";
import { pageMetadata } from "@/lib/seo";
import { ProjectImage, ProjectImageViewer } from "@/components/sections/ProjectImageViewer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Header, Footer } from "@/components/layout";
import { BASE_PATH } from "@/lib/constants";
import { ODONTOHUB } from "@/lib/portfolio";
import { quoteHref } from "@/lib/offers";

const description = "Conheça o OdontoHub, projeto demonstrativo da Digital S&D com agenda, pacientes e personalização para a rotina odontológica.";
export const metadata = pageMetadata(
  "/portfolio/odontohub/",
  "OdontoHub — projeto demonstrativo | Digital S&D",
  description,
  { url: ODONTOHUB.cover, width: 1425, height: 940, alt: "Interface real do projeto demonstrativo OdontoHub" },
);

export default function OdontoHubPage({ locale = "pt" }: { locale?: Locale } = {}) {
  const t = createTranslator(locale);
  return (
    <>
      <Header locale={locale} />
      <ProjectImageViewer locale={locale}>
      <main id="conteudo" tabIndex={-1}>
        <section className="pt-28 md:pt-36 pb-12 md:pb-16 bg-grid">
          <div className="container-custom">
            <Link href={localizedHref("/#portfolio", locale)} className="inline-flex py-3 mb-5 text-sm text-blue-300 underline underline-offset-4">{t("Voltar aos projetos")}</Link>
            <div className="max-w-3xl">
                <span className="badge mb-5">{t("Projeto demonstrativo · Desenvolvimento interno")}</span>
              <h1 className="font-sora font-bold text-4xl md:text-6xl mb-5">{t("OdontoHub")}{t(" ")}<span className="block text-gradient text-2xl md:text-4xl mt-3">{t("A rotina da clínica, em uma experiência conectada.")}</span></h1>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">{t("Uma vitrine da nossa capacidade de transformar rotinas em interfaces claras: da visão do dia ao contexto do paciente, com identidade visual personalizável.")}</p>
              <p className="text-sm text-blue-200 border-l-2 border-blue-400 pl-4 mb-7">{t("Conceito desenvolvido pela Digital S&D para demonstrar interfaces de sistemas web. Os dados são fictícios; não é um sistema em uso por uma clínica.")}</p>
              <div className="flex flex-wrap gap-3"><a href={localizedHref("#telas", locale)} className="btn-primary">{t("Explorar as telas ")}<ArrowRight size={17} aria-hidden="true" /></a><Link href={localizedHref(quoteHref("Sistema Web personalizado"), locale)} className="btn-outline">{t("Conversar sobre algo parecido")}</Link></div>
            </div>
            <figure className="mt-10 md:mt-12">
              <ProjectImage locale={locale} src={`${BASE_PATH}${ODONTOHUB.cover}`} alt={t("Tela de visão geral do OdontoHub com agenda de pacientes fictícios, visão financeira e atalhos de navegação.")} width={1425} height={940} preload sizes="(min-width: 1280px) 1216px, 100vw" className="rounded-xl border border-white/20 w-full h-auto" />
              <figcaption className="text-gray-400 text-sm mt-3">{t("Visão geral do sistema com dados ilustrativos.")}</figcaption>
            </figure>
          </div>
        </section>
        <CaseProjectDetails locale={locale} slug="odontohub" />
        <section id="telas" className="py-16 md:py-24">
          <div className="container-custom">
            <h2 className="font-sora font-bold text-3xl md:text-4xl mb-4">{t("Explore a interface.")}</h2>
            <p className="text-gray-300 max-w-2xl mb-10">{t("Veja como cada área do sistema foi organizada. As imagens usam dados ilustrativos e podem ser ampliadas.")}</p>
            <div className="space-y-14 md:space-y-20">
              {ODONTOHUB.gallery.map(screen => (
                <figure key={screen.id} id={screen.id} className="scroll-mt-28">
                  <figcaption className="grid md:grid-cols-2 gap-3 md:gap-6 mb-5 items-start"><h3 className="font-sora font-semibold text-2xl">{t(screen.title)}</h3><p className="text-gray-300 leading-relaxed">{t(screen.description)}</p></figcaption>
                  <ProjectImage locale={locale} src={`${BASE_PATH}/images/portfolio/odontohub/${screen.image}`} alt={t(screen.alt)} width={1425} height={940} sizes="(min-width: 1280px) 1216px, 100vw" className="w-full h-auto rounded-xl border border-white/20" />
                </figure>
              ))}
            </div>
          </div>
        </section>
        <section className="py-14 md:py-20 bg-brand-black">
          <div className="container-custom grid md:grid-cols-[1fr_300px] gap-10 md:gap-20 items-center max-w-5xl">
            <div><span className="badge mb-4">{t("Experiência mobile")}</span><h2 className="font-sora font-semibold text-3xl mb-5">{t("A rotina também cabe no celular.")}</h2><p className="text-gray-300 leading-relaxed mb-5">{t("A interface se adapta a telas pequenas, com uma agenda em lista para facilitar a consulta de horários pelo celular.")}</p></div>
            <figure className="max-w-[260px] mx-auto w-full"><ProjectImage locale={locale} src={`${BASE_PATH}/images/portfolio/odontohub/mobile.webp`} alt={t("Visão real da agenda em lista do OdontoHub em um celular, com horários e pacientes fictícios.")} width={375} height={812} sizes="260px" className="w-full h-auto rounded-2xl border border-white/20" /><figcaption className="text-gray-400 text-xs mt-3">{t("Agenda na versão mobile.")}</figcaption></figure>
          </div>
        </section>
        <section className="py-16 md:py-24">
          <div className="container-custom max-w-4xl">
            <div className="rounded-2xl bg-brand-blue/10 border border-brand-blue/30 p-6 md:p-9">
              <h2 className="font-sora font-bold text-2xl md:text-3xl mb-4">{t("Sua rotina, seu próprio sistema.")}</h2>
              <p className="text-gray-300 mb-6">{t("Em um projeto para sua empresa, definimos as funcionalidades, as integrações e a proteção das informações de acordo com a sua operação.")}</p>
              <div className="flex flex-wrap gap-3"><Link href={localizedHref(quoteHref("Sistema Web personalizado"), locale)} className="btn-primary">{t("Conversar sobre meu projeto ")}<ArrowRight size={17} aria-hidden="true" /></Link><Link href={localizedHref("/#servicos", locale)} className="btn-outline">{t("Conhecer sites e landing pages")}</Link></div>
            </div>
          </div>
        </section>
      </main>
      </ProjectImageViewer>
      <Footer locale={locale} />
    </>
  );
}
