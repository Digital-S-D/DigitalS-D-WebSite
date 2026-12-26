import { createTranslator, type Locale } from "@/lib/i18n";
import { CASE_STUDIES, type CaseSlug } from "@/lib/case-studies";

export default function CaseProjectDetails({ locale = "pt", slug }: { slug: CaseSlug; locale?: Locale }) {
  const t = createTranslator(locale);
  const project = CASE_STUDIES[slug];
  const content = project[locale];

  return (
    <section className="py-12 md:py-16 border-y border-white/10" aria-labelledby={`${slug}-case`}>
      <div className="container-custom">
        <div className="max-w-3xl mb-7 md:mb-9">
          <h2 id={`${slug}-case`} className="font-sora font-semibold text-2xl md:text-3xl mb-4">{content.heading}</h2>
          <p className="text-gray-300 leading-relaxed">{content.intro}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {content.features.map(feature => (
            <article key={feature.title} className="rounded-xl border border-white/15 p-5 md:p-6">
              <h3 className="font-sora font-semibold text-lg mb-3">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 md:mt-10 grid gap-3 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
          <div className="max-w-3xl">
            <h3 className="font-semibold text-lg mb-2">{t("Tecnologia a serviço da experiência")}</h3>
            <p className="text-gray-300 leading-relaxed">{content.technology}</p>
          </div>
          <p className="text-sm text-gray-400 max-w-xs md:text-right">{t("Tecnologias utilizadas")}: <span className="text-blue-200">{project.stack}</span></p>
        </div>
      </div>
    </section>
  );
}
