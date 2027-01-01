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

const title = "Erick Tattoo — portfólio de tatuagens e vídeos | Digital S&D";
const description = "Conheça o site do Erick Tattoo, tatuador no Buritis, em Belo Horizonte, com galeria 3D, fotos e vídeos de parcerias e orçamento pelo WhatsApp.";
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
                <h1 className="font-sora font-bold text-4xl md:text-5xl mb-5">Erick Tattoo<span className="block text-gradient text-2xl md:text-3xl mt-4">{t("Realismo em preto e cinza, visto de perto.")}</span></h1>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">{t("No site que criamos para o Erick, tatuador que atende no Studio 6, no Buritis (Belo Horizonte), você pode ampliar cada traço, acompanhar as sessões e pedir um orçamento pelo WhatsApp.")}</p>
                <div className="flex flex-wrap gap-3">
                  <a href={ERICK_TATTOO.website} target="_blank" rel="noopener noreferrer" className="btn-primary">{t("Conhecer o site do Erick Tattoo")}<ArrowRight size={17} aria-hidden="true" /></a>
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
              <h2 id="erick-telas" className="font-sora font-semibold text-3xl mb-5">{t("O site no celular e no computador")}</h2>
              <p className="text-gray-300 leading-relaxed">{t("Toque em uma tela para ampliar. Para girar a galeria ou assistir aos vídeos, abra o site do Erick.")}</p>
            </div>
            <h3 className="font-sora text-xl font-semibold mt-10 mb-5">{t("No celular")}</h3>
            <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible">
              <figure className="shrink-0 w-[70%] max-w-[300px] snap-start md:w-full md:mx-auto">
                <ProjectImage locale={locale} src={`${BASE_PATH}${ERICK_TATTOO.mobileCover}`} alt={t("Abertura do site de Erick no celular")} width={780} height={1600} sizes="(min-width: 768px) 300px, 70vw" className="w-full h-auto rounded-xl border border-white/20" />
                <figcaption className="text-gray-400 text-sm mt-3">{t("Abertura do site de Erick no celular")}</figcaption>
              </figure>
              <figure className="shrink-0 w-[70%] max-w-[300px] snap-start md:w-full md:mx-auto">
                <ProjectImage locale={locale} src={`${BASE_PATH}/images/portfolio/erick-tattoo/galeria-mobile.webp`} alt={t("Galeria 3D no celular")} width={780} height={2556} sizes="(min-width: 768px) 300px, 70vw" className="w-full h-auto rounded-xl border border-white/20" />
                <figcaption className="text-gray-400 text-sm mt-3">{t("Galeria 3D no celular")}</figcaption>
              </figure>
              <figure className="shrink-0 w-[70%] max-w-[300px] snap-start md:w-full md:mx-auto">
                <ProjectImage locale={locale} src={`${BASE_PATH}/images/portfolio/erick-tattoo/videos-mobile.webp`} alt={t("Parceria com Menor Sorriso no celular")} width={780} height={1730} sizes="(min-width: 768px) 300px, 70vw" className="w-full h-auto rounded-xl border border-white/20" />
                <figcaption className="text-gray-400 text-sm mt-3">{t("Parceria com Menor Sorriso no celular")}</figcaption>
              </figure>
            </div>
            <h3 className="font-sora text-xl font-semibold mt-10 mb-5">{t("No computador")}</h3>
            <div className="grid gap-6 md:grid-cols-2">
              <figure className="md:col-span-2">
                <ProjectImage locale={locale} src={`${BASE_PATH}/images/portfolio/erick-tattoo/trabalhos.webp`} alt={t("Galeria 3D no computador")} width={1360} height={1117} sizes="(min-width: 1100px) 1100px, 100vw" className="w-full h-auto rounded-xl border border-white/20" />
                <figcaption className="text-gray-400 text-sm mt-3">{t("Galeria 3D no computador")}</figcaption>
              </figure>
              <figure>
                <ProjectImage locale={locale} src={`${BASE_PATH}/images/portfolio/erick-tattoo/colaboracoes.jpg`} alt={t("Parceria com Menor Índio no computador")} width={1519} height={880} sizes="(min-width: 768px) 540px, 100vw" className="w-full h-auto rounded-xl border border-white/20" />
                <figcaption className="text-gray-400 text-sm mt-3">{t("Parceria com Menor Índio no computador")}</figcaption>
              </figure>
              <figure>
                <ProjectImage locale={locale} src={`${BASE_PATH}/images/portfolio/erick-tattoo/artista.webp`} alt={t("Erick no estúdio e apresentação do artista")} width={1360} height={710} sizes="(min-width: 768px) 540px, 100vw" className="w-full h-auto rounded-xl border border-white/20" />
                <figcaption className="text-gray-400 text-sm mt-3">{t("Erick no estúdio e apresentação do artista")}</figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="pb-16 md:pb-24"><div className="container-custom"><div className="rounded-2xl bg-brand-blue/10 border border-brand-blue/30 p-6 md:p-10"><h2 className="font-sora font-bold text-2xl md:text-3xl mb-4">{t("Quer mostrar seu trabalho de perto?")}</h2><p className="text-gray-300 max-w-2xl mb-6">{t("Conte o que seus clientes costumam perguntar antes de contratar você. A gente planeja uma página que responda a essas dúvidas e facilite o primeiro contato.")}</p><div className="flex flex-wrap gap-3"><Link href={localizedHref(quoteHref("Landing Page"), locale)} className="btn-primary">{t("Conversar sobre minha landing page ")}<ArrowRight size={17} aria-hidden="true" /></Link><Link href={localizedHref("/landing-pages/", locale)} className="text-blue-300 underline py-3">{locale === "en" ? "Explore landing page development" : "Como criamos uma landing page"}</Link><Link href={localizedHref("/#portfolio", locale)} className="btn-outline">{t("Ver outros projetos")}</Link></div></div></div></section>
      </main>
    </ProjectImageViewer>
    <Footer locale={locale} />
  </>;
}
