import { useRouter } from "next/router";
import { motion } from "framer-motion";
import DownloadCvPdf from "@/components/DownloadCvPdf";
import WhatsAppButton from "@/components/WhatsAppButton";
import EmailButton from "@/components/EmailButton";
import NavBar from "@/components/NavBar";
import AmbientBackground from "@/components/AmbientBackground";
import Footer from "@/components/Footer";
import GlassPanel from "@/components/GlassPanel";
import ExperienciaHome from "@/components/ExperienciaHome";
import { useTranslation } from "@/lib/i18n";

const stackTags = ["React", "Next.js", "TypeScript", "Node.js"];

export default function Home() {
  const router = useRouter();
  const { t } = useTranslation();

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  const heroStagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };
  const heroItem = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <AmbientBackground />

      <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-gutter pt-32 pb-section-gap">
        <motion.section
          initial="hidden"
          animate="visible"
          variants={heroStagger}
          className="min-h-[500px] flex flex-col justify-center items-start mb-section-gap"
        >
          <motion.div
            variants={heroItem}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="font-label-mono text-label-mono text-secondary">{t.home.badge}</span>
          </motion.div>

          <motion.h1
            variants={heroItem}
            className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-6 max-w-4xl"
          >
            {t.home.heroTitlePre}
            <span className="text-primary-container">{t.home.heroTitleHighlight}</span>
            {t.home.heroTitleSuf}
          </motion.h1>

          <motion.p variants={heroItem} className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-10">
            {t.home.subtitle}
          </motion.p>

          <motion.div variants={heroItem} className="flex flex-wrap gap-4">
            <a
              href="#contato"
              className="inline-flex items-center justify-center px-6 py-3 rounded bg-primary-container text-on-primary-container font-label-mono text-label-mono font-bold transition-transform hover:scale-105 active:scale-95 hover:shadow-[0_0_20px_rgba(0,245,255,0.4)]"
            >
              {t.home.ctaContact}
            </a>
            <button
              onClick={() => router.push("/experiencias")}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-outline-variant text-on-surface font-label-mono text-label-mono transition-all hover:border-primary-container hover:text-primary-container hover:scale-105 active:scale-95"
            >
              {t.home.ctaExperience} →
            </button>
          </motion.div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
          className="mb-section-gap"
        >
          <div className="flex justify-between items-end mb-10">
            <h2 className="font-headline-md text-headline-md text-on-surface">{t.home.aboutPreview.kicker}</h2>
            <button
              onClick={() => router.push("/sobre")}
              className="hidden md:inline-flex items-center gap-2 font-label-mono text-label-mono text-primary-container hover:text-primary transition-colors"
            >
              {t.home.aboutPreview.moreLink} →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            <GlassPanel className="col-span-1 md:col-span-8 rounded-xl p-8 glow-hover flex flex-col justify-between">
              <div>
                <h3 className="font-headline-md text-2xl text-on-surface mb-4">{t.home.aboutPreview.bioTitle}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6">{t.home.aboutPreview.bio}</p>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {stackTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded bg-surface-container-high border border-outline-variant font-label-mono text-caption text-secondary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </GlassPanel>

            <div className="col-span-1 md:col-span-4 glass-panel rounded-xl p-6 bg-surface-container-lowest font-label-mono text-label-mono flex flex-col">
              <div className="flex gap-2 mb-4 pb-4 border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-error" />
                <div className="w-3 h-3 rounded-full bg-secondary-container" />
                <div className="w-3 h-3 rounded-full bg-secondary" />
              </div>
              <div className="flex-1">
                <div className="text-on-surface-variant mb-1">
                  <span className="text-secondary">visitor@joao-dev</span>:<span className="text-primary-container">~</span>$ whoami
                </div>
                <div className="text-on-surface mb-4">{t.home.aboutPreview.terminalRole}</div>
                <div className="text-on-surface-variant mb-1">
                  <span className="text-secondary">visitor@joao-dev</span>:<span className="text-primary-container">~</span>${" "}
                  {t.home.aboutPreview.terminalInterestsLabel}
                </div>
                <div className="text-on-surface mb-4">
                  {t.home.aboutPreview.interests.map((interest) => (
                    <div key={interest}>- {interest}</div>
                  ))}
                </div>
                <div className="text-on-surface-variant">
                  <span className="text-secondary">visitor@joao-dev</span>:<span className="text-primary-container">~</span>${" "}
                  <span className="terminal-cursor inline-block w-2 h-4 bg-primary-container align-middle" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 md:hidden">
            <button
              onClick={() => router.push("/sobre")}
              className="inline-flex items-center gap-2 font-label-mono text-label-mono text-primary-container hover:text-primary transition-colors"
            >
              {t.home.aboutPreview.moreLink} →
            </button>
          </div>
        </motion.section>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          <ExperienciaHome />
        </motion.div>

        <motion.section
          id="contato"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
          className="flex flex-col md:flex-row justify-center w-full gap-gutter scroll-mt-24"
        >
          <GlassPanel className="w-full md:w-1/2 rounded-xl p-8 glow-hover text-center">
            <h2 className="font-headline-md text-headline-md text-primary mb-2">{t.home.contactCvTitle}</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">{t.home.contactCvText}</p>
            <div className="flex justify-center">
              <DownloadCvPdf />
            </div>
          </GlassPanel>

          <GlassPanel className="w-full md:w-1/2 rounded-xl p-8 glow-hover text-center">
            <h2 className="font-headline-md text-headline-md text-primary mb-2">{t.home.contactTalkTitle}</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">{t.home.contactTalkText}</p>
            <div className="flex flex-col md:flex-row justify-center items-center gap-4">
              <WhatsAppButton phoneNumber="+5562998671605" message="Olá, vi seu site e gostaria de conversar!" />
              <EmailButton
                email="joaoantoniomartinst@gmail.com"
                subject="Contato através do seu site"
                body="Olá João, vi seu site e gostaria de entrar em contato!"
              />
            </div>
          </GlassPanel>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}
