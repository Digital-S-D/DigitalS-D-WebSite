import { createTranslator, localizedHref, type Locale } from "@/lib/i18n";
import CaseProjectDetails from "@/components/sections/CaseProjectDetails";
import { pageMetadata } from "@/lib/seo";
import { ProjectImage, ProjectImageViewer } from "@/components/sections/ProjectImageViewer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Header, Footer } from "@/components/layout";
import { BASE_PATH } from "@/lib/constants";
import { ERICK_TATTOO } from "@/lib/portfolio";
import { quoteHref } from "@/lib/offers";

const title = "Erick Tattoo — landing page de tatuador | Digital S&D";
const description = "Conheça o projeto Erick Tattoo, uma landing page publicada com identidade visual, portfólio de tatuagens e solicitação de orçamento pelo WhatsApp.";
export const metadata = pageMetadata("/portfolio/erick-tattoo/", title, description, {
  url: ERICK_TATTOO.cover, width: ERICK_TATTOO.width, height: ERICK_TATTOO.height, alt: "Captura da abertura do site Erick Tattoo no computador",
});

export default function ErickTattooPage({ locale = "pt" }: { locale?: Locale } = {}) {
  const t = createTranslator(locale);
  return <>
    <Header locale={locale} />
    <ProjectImageViewer locale={locale}>
      <main id="conteudo" tabIndex={-1}>
        <section className="pt-28 md:pt-36 pb-16 bg-grid">
          <div className="container-custom">
            <Link href={localizedHref("/#portfolio", locale)} className="inline-flex py-3 mb-5 text-sm text-blue-300 underline underline-offset-4">{t("Voltar aos projetos")}</Link>
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="badge mb-5">{t(ERICK_TATTOO.category)}</span>
                <h1 className="font-sora font-bold text-4xl md:text-5xl mb-5">Erick Tattoo<span className="block text-gradient text-2xl md:text-3xl mt-4">{t("Uma identidade autoral e um caminho direto para o agendamento.")}</span></h1>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">{t("Uma landing page para apresentar os trabalhos do artista, valorizar sua identidade e facilitar pedidos de orçamento.")}</p>
                <div className="flex flex-wrap gap-3">
                  <a href={ERICK_TATTOO.website} target="_blank" rel="noopener noreferrer" className="btn-primary">{t("Visitar site publicado")}<ArrowRight size={17} aria-hidden="true" /></a>
                  <Link href={localizedHref(quoteHref("Landing Page"), locale)} className="btn-outline">{t("Quero uma landing page ")}</Link>
                </div>
              </div>
              <figure>
                <ProjectImage locale={locale} src={`${BASE_PATH}${ERICK_TATTOO.cover}`} alt={t("Captura da abertura do site Erick Tattoo no computador")} width={ERICK_TATTOO.width} height={ERICK_TATTOO.height} preload sizes="(min-width: 1024px) 560px, 100vw" className="w-full h-auto rounded-xl border border-white/20" />
                <figcaption className="text-gray-400 text-sm mt-3">{t("Capturas da interface em funcionamento. Toque na imagem para ampliar.")}</figcaption>
              </figure>
            </div>
          </div>
        </section>
        <CaseProjectDetails locale={locale} slug="erick-tattoo" />
        <section className="py-16 md:py-24" id="telas" aria-labelledby="erick-telas">
          <div className="container-custom">
            <div className="max-w-3xl mb-10">
              <span className="badge mb-4">{t("Capturas da interface")}</span>
              <h2 id="erick-telas" className="font-sora font-semibold text-3xl mb-5">{t("Trabalhos e identidade do artista")}</h2>
              <p className="text-gray-300 leading-relaxed">{t("A galeria destaca as tatuagens e a apresentação aproxima o visitante do artista.")}</p>
            </div>
            <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.42fr)] md:items-start">
              <figure className="md:col-span-2">
                <ProjectImage locale={locale} src={`${BASE_PATH}/images/portfolio/erick-tattoo/trabalhos.webp`} alt={t("Captura da galeria de trabalhos de Erick Tattoo")} width={1333} height={640} sizes="(min-width: 1024px) 1100px, 100vw" className="w-full h-auto rounded-xl border border-white/20" />
                <figcaption className="text-gray-400 text-sm mt-3">{t("Galeria de trabalhos e técnicas.")}</figcaption>
              </figure>
              <figure>
                <ProjectImage locale={locale} src={`${BASE_PATH}/images/portfolio/erick-tattoo/artista.webp`} alt={t("Apresentação do artista no site Erick Tattoo")} width={1008} height={391} sizes="(min-width: 1024px) 1000px, 100vw" className="w-full h-auto rounded-xl border border-white/20" />
                <figcaption className="text-gray-400 text-sm mt-3">{t("Apresentação do artista.")}</figcaption>
              </figure>
              <figure className="w-full max-w-[360px] mx-auto">
                <ProjectImage locale={locale} src={`${BASE_PATH}${ERICK_TATTOO.mobileCover}`} alt={t("Captura da abertura do site Erick Tattoo no celular")} width={ERICK_TATTOO.mobileWidth} height={ERICK_TATTOO.mobileHeight} sizes="(min-width: 768px) 320px, 90vw" className="w-full h-auto rounded-xl border border-white/20" />
                <figcaption className="text-gray-400 text-sm mt-3">{t("Abertura do site na versão mobile.")}</figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="pb-16 md:pb-24"><div className="container-custom"><div className="rounded-2xl bg-brand-blue/10 border border-brand-blue/30 p-6 md:p-10"><h2 className="font-sora font-bold text-2xl md:text-3xl mb-4">{t("Como apresentar seu trabalho em uma landing page?")}</h2><p className="text-gray-300 max-w-2xl mb-6">{t("Podemos planejar uma página que reúna sua identidade, seus trabalhos e um caminho claro de contato.")}</p><div className="flex flex-wrap gap-3"><Link href={localizedHref(quoteHref("Landing Page"), locale)} className="btn-primary">{t("Conversar sobre minha landing page ")}<ArrowRight size={17} aria-hidden="true" /></Link><Link href={localizedHref("/#portfolio", locale)} className="btn-outline">{t("Ver outros projetos")}</Link></div></div></div></section>
      </main>
    </ProjectImageViewer>
    <Footer locale={locale} />
  </>;
}
