import { useRouter } from "next/router";
import { motion } from "framer-motion";
import { experienciasPorIdioma } from "@/data/experiencias";
import { useTranslation } from "@/lib/i18n";
import GlassPanel from "@/components/GlassPanel";
import ProjetosLista from "@/components/ProjetosLista";

export default function ExperienciaHome() {
  const router = useRouter();
  const { t, locale } = useTranslation();
  const ultimaExperiencia = experienciasPorIdioma[locale][0];

  return (
    <section id="experiencias" className="mb-section-gap">
      <h2 className="font-headline-md text-headline-md text-primary mb-6">{t.home.latestExperienceTitle}</h2>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <GlassPanel className="rounded-xl p-6 md:p-8 glow-hover">
          <h3 className="font-body-lg text-body-lg font-bold text-on-surface">{ultimaExperiencia.cargo}</h3>
          <p className="font-body-md text-body-md text-secondary mt-1">
            {ultimaExperiencia.empresa} — {ultimaExperiencia.periodo}
          </p>

          <ul className="list-disc list-inside mt-4 text-on-surface-variant space-y-2 font-body-md text-body-md">
            {ultimaExperiencia.descricao.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          {ultimaExperiencia.projetos && ultimaExperiencia.projetos.length > 0 && (
            <div className="mt-6">
              <ProjetosLista titulo={t.common.projectsLabel} projetos={ultimaExperiencia.projetos} compacto />
            </div>
          )}

          <div className="mt-6">
            <h4 className="font-label-mono text-caption text-on-surface-variant uppercase mb-2">
              {t.common.technologiesLabel}
            </h4>
            <div className="flex flex-wrap gap-2">
              {ultimaExperiencia.tecnologias.map((tech, i) => (
                <span
                  key={i}
                  className="font-label-mono text-caption px-3 py-1 rounded bg-surface-container-high border border-outline-variant text-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </GlassPanel>
      </motion.div>

      <div className="flex justify-center mt-8">
        <button
          onClick={() => router.push("/experiencias")}
          className="inline-flex items-center gap-2 px-6 py-3 rounded border border-outline-variant text-on-surface font-label-mono text-label-mono transition-all hover:border-primary-container hover:text-primary-container hover:scale-105 active:scale-95"
        >
          {t.common.seeMore} →
        </button>
      </div>
    </section>
  );
}
