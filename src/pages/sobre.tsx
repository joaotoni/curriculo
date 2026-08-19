import { motion } from "framer-motion";
import NavBar from "@/components/NavBar";
import AmbientBackground from "@/components/AmbientBackground";
import Footer from "@/components/Footer";
import GlassPanel from "@/components/GlassPanel";
import DownloadCvPdf from "@/components/DownloadCvPdf";
import useGitHubLanguages from "@/adapters/useGitHubLanguages";
import { useTranslation } from "@/lib/i18n";
import { getLanguageColor } from "@/lib/languageColors";

const alsoWorkWith = ["Node.js", "Express", "Java", "SQL", "MongoDB", "PostgreSQL", "Git", "Docker", "Postman", "Figma"];

export default function Sobre() {
  const { t } = useTranslation();
  const languages = useGitHubLanguages().slice(0, 6);

  const reveal = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <AmbientBackground />

      <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-gutter pt-32 pb-section-gap">
        <motion.section
          initial="hidden"
          animate="visible"
          variants={reveal}
          className="mb-section-gap grid grid-cols-1 md:grid-cols-12 gap-gutter items-center"
        >
          <div className="md:col-span-8 order-2 md:order-1">
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6">
              {t.sobre.heroTitle}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-2xl">{t.sobre.heroText}</p>
            <div className="flex flex-wrap gap-4">
              <DownloadCvPdf />
              <a
                href="/#contato"
                className="inline-flex items-center justify-center px-6 py-3 rounded border border-outline-variant text-on-surface font-label-mono text-label-mono transition-all hover:border-primary-container hover:text-primary-container hover:scale-105 active:scale-95"
              >
                {t.common.contactMe}
              </a>
            </div>
          </div>
          <div className="md:col-span-4 order-1 md:order-2 flex justify-center">
            <div className="animate-float w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-outline-variant p-2 glass-panel hover:border-primary-container transition-colors duration-500 hover:shadow-[0_0_40px_rgba(0,245,255,0.2)]">
              <img src="/foto.jpg" alt="João Antonio" className="w-full h-full object-cover rounded-full" />
            </div>
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          className="mb-section-gap"
        >
          <GlassPanel className="rounded-xl p-8 md:p-12">
            <h2 className="font-headline-md text-headline-md text-secondary mb-6">{t.sobre.philosophyTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {t.sobre.philosophyItems.map((item) => (
                <div key={item.title}>
                  <h3 className="font-body-lg text-body-lg font-bold text-primary mb-3">{item.title}</h3>
                  <p className="text-on-surface-variant font-body-md text-body-md">{item.text}</p>
                </div>
              ))}
            </div>
          </GlassPanel>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
        >
          <h2 className="font-headline-md text-headline-md text-primary mb-8 text-center">{t.sobre.skillsTitle}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            <GlassPanel className="rounded-lg p-6 glow-hover">
              <div className="flex flex-col gap-1 mb-6 border-b border-outline-variant pb-4">
                <h3 className="font-body-lg text-body-lg font-bold">{t.sobre.languagesTitle}</h3>
                <p className="font-body-md text-sm text-on-surface-variant">{t.sobre.languagesSubtitle}</p>
              </div>

              {languages.length === 0 ? (
                <p className="font-label-mono text-label-mono text-on-surface-variant">{t.common.loading}</p>
              ) : (
                <ul className="space-y-4">
                  {languages.map((lang) => (
                    <li key={lang.language}>
                      <div className="flex justify-between font-label-mono text-label-mono mb-1">
                        <span>{lang.language}</span>
                        <span className="text-primary-container">{lang.percentage}%</span>
                      </div>
                      <div className="w-full bg-surface-variant h-1 rounded overflow-hidden">
                        <motion.div
                          className="h-full rounded"
                          style={{ backgroundColor: getLanguageColor(lang.language) }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${lang.percentage}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut" }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </GlassPanel>

            <GlassPanel className="rounded-lg p-6 glow-hover">
              <h3 className="font-body-lg text-body-lg font-bold mb-6 border-b border-outline-variant pb-4">
                {t.sobre.alsoTitle}
              </h3>
              <div className="flex flex-wrap gap-3">
                {alsoWorkWith.map((skill) => (
                  <span
                    key={skill}
                    className="font-label-mono text-caption px-3 py-2 bg-surface-container-high border border-outline-variant rounded text-on-surface"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </GlassPanel>
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}
