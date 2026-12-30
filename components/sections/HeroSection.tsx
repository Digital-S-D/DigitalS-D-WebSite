import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import { createTranslator, localizedHref, type Locale } from "@/lib/i18n";
import { BASE_PATH } from "@/lib/constants";
import { ERICK_TATTOO } from "@/lib/portfolio";

export function HeroSection({ locale = "pt" }: { locale?: Locale } = {}) {
  const t = createTranslator(locale);
  return <section id="hero" className="home-hero home-light">
    <div className="container-custom hero-layout">
      <div className="hero-copy">
        <span className="eyebrow">{t("Design e desenvolvimento web")}</span>
        <h1>{t("Sites e landing pages ")}<span>{t("para o seu negócio.")}</span></h1>
        <p>{t("Ajudamos pequenas empresas e autônomos a apresentar seus serviços e receber pedidos de orçamento pelo WhatsApp ou formulário.")}</p>
        <div className="hero-actions">
          <a href="#contato" className="btn-primary">{t("Conversar sobre meu projeto")}<ArrowRight size={18} aria-hidden="true" /></a>
          <a href="#portfolio" className="home-text-link">{t("Ver projetos")}<ArrowRight size={18} aria-hidden="true" /></a>
        </div>
        <ul className="hero-benefits">{["Orientação em cada etapa", "Design para sua marca", "Adaptado ao celular"].map(item => <li key={item}><CheckCircle size={16} aria-hidden="true" />{t(item)}</li>)}</ul>
      </div>
      {/* Real desktop and mobile captures of the published project. */}
      <Link href={localizedHref(ERICK_TATTOO.href, locale)} className="hero-showcase" aria-label={t("Conhecer o projeto Erick Tattoo")}>
        <div className="showcase-halo" aria-hidden="true" />
        <div className="browser-frame"><div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>ericktatoo.pages.dev</span></div>
          <Image src={`${BASE_PATH}${ERICK_TATTOO.cover}`} alt={t("Captura da abertura do site Erick Tattoo no computador")} width={ERICK_TATTOO.width} height={ERICK_TATTOO.height} preload sizes="(min-width: 1024px) 560px, 90vw" />
        </div>
        <div className="phone-frame"><Image src={`${BASE_PATH}${ERICK_TATTOO.mobileCover}`} alt={t("Captura da abertura do site Erick Tattoo no celular")} width={ERICK_TATTOO.mobileWidth} height={ERICK_TATTOO.mobileHeight} sizes="(min-width: 1024px) 160px, 100px" /></div>
        <span className="showcase-caption">{t("Projeto publicado · Desktop e mobile")}<ArrowRight size={16} aria-hidden="true" /></span>
      </Link>
    </div>
  </section>;
}
