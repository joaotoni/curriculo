import { useRouter } from "next/router";
import { motion } from "framer-motion";
import { experienciasPorIdioma } from "@/data/experiencias";
import NavBar from "@/components/NavBar";
import AmbientBackground from "@/components/AmbientBackground";
import Footer from "@/components/Footer";
import GlassPanel from "@/components/GlassPanel";
import ProjetosLista from "@/components/ProjetosLista";
import { useTranslation } from "@/lib/i18n";

const nodeStyles = [
  { border: "border-primary", dot: "bg-primary", glow: "shadow-[0_0_15px_rgba(233,254,255,0.3)]", opacity: "" },
  { border: "border-secondary", dot: "bg-secondary", glow: "", opacity: "" },
  { border: "border-secondary", dot: "bg-secondary", glow: "", opacity: "" },
  { border: "border-outline", dot: "bg-outline", glow: "", opacity: "opacity-80" },
];

export default function Experiencias() {
  const router = useRouter();
  const { t, locale } = useTranslation();
  const experiencias = experienciasPorIdioma[locale];

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <AmbientBackground />

      <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-gutter pt-32 pb-section-gap relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16 md:text-center"
        >
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-4">
            {t.experiencias.title}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            {t.experiencias.subtitle}
          </p>
        </motion.div>

        <div className="relative">
          <motion.div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-primary-container/50 to-primary-container/5 origin-top"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />

          {experiencias.map((exp, index) => {
            const style = nodeStyles[index % nodeStyles.length];
            const isReversed = index % 2 === 1;

            return (
              <div
                key={exp.empresa + exp.periodo}
                className={`relative mb-16 md:mb-24 md:flex justify-between items-center w-full z-10 ${
                  isReversed ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="hidden md:block md:w-5/12" />

                <motion.div
                  className={`absolute left-6 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-surface-container-high border-2 ${style.border} ${style.glow} flex items-center justify-center`}
                  initial={{ scale: 0.4, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <div className={`w-3 h-3 rounded-full ${style.dot}`} />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className={`ml-16 md:ml-0 md:w-5/12 ${style.opacity}`}
                >
                  <GlassPanel className="rounded-xl p-8 glow-hover">
                    <div className="flex flex-col md:flex-row justify-between md:items-center mb-4 gap-2">
                      <h3 className="font-headline-md text-headline-md text-on-surface">{exp.cargo}</h3>
                      <span className="font-label-mono text-label-mono text-secondary px-3 py-1 bg-secondary/10 rounded border border-secondary/20 whitespace-nowrap">
                        {exp.periodo}
                      </span>
                    </div>
                    <p className="font-body-lg text-body-lg text-primary-container font-medium mb-6">{exp.empresa}</p>

                    <ul className="list-disc list-inside font-body-md text-body-md text-on-surface-variant space-y-2 mb-6">
                      {exp.descricao.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>

                    {exp.projetos && exp.projetos.length > 0 && (
                      <ProjetosLista titulo={t.common.projectsLabel} projetos={exp.projetos} />
                    )}

                    <div className="flex flex-wrap gap-2">
                      {exp.tecnologias.map((tech, i) => (
                        <span
                          key={i}
                          className="font-label-mono text-caption px-2 py-1 bg-surface-variant border border-outline-variant rounded text-on-surface"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </GlassPanel>
                </motion.div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center mt-8">
          <button
            onClick={() => router.push("/")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded border border-outline-variant text-on-surface font-label-mono text-label-mono transition-all hover:border-primary-container hover:text-primary-container hover:scale-105 active:scale-95"
          >
            ← {t.common.backHome}
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
}
