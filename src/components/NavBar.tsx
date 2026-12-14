import { useRouter } from "next/router";
import { useState } from "react";
import { motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import { LuTerminal } from "react-icons/lu";
import { useTranslation, locales, Locale } from "@/lib/i18n";

export default function NavBar() {
  const router = useRouter();
  const { t, locale } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/sobre", label: t.nav.about },
    { href: "/experiencias", label: t.nav.experience },
    { href: "/#contato", label: t.nav.contact },
  ];

  const isActive = (href: string) => href !== "/#contato" && router.pathname === href;

  const changeLocale = (nextLocale: Locale) => {
    router.push(router.pathname, router.asPath, { locale: nextLocale });
    setIsOpen(false);
  };

  const navStagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06 } },
  };
  const navItem = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
  };

  return (
    <>
      <motion.nav
        initial="hidden"
        animate="visible"
        variants={navStagger}
        aria-label="Main Navigation"
        className="hidden md:block fixed top-0 left-0 w-full z-50 h-20 bg-background/80 backdrop-blur-lg border-b border-white/10"
      >
        <div className="flex justify-between items-center h-full w-full max-w-container-max mx-auto px-gutter">
          <motion.a
            variants={navItem}
            href="/"
            className="flex items-center gap-2 font-headline-md text-headline-md font-bold tracking-tighter text-primary hover:text-secondary transition-colors"
          >
            <LuTerminal size={24} />
            JOÃO.DEV
          </motion.a>

          <ul className="flex items-center gap-6">
            {links.map((link) => (
              <motion.li key={link.href} variants={navItem}>
                <a
                  href={link.href}
                  className={`font-label-mono text-label-mono pb-1 border-b-2 transition-colors ${
                    isActive(link.href)
                      ? "text-primary border-primary font-bold"
                      : "text-on-surface-variant border-transparent hover:text-secondary"
                  }`}
                >
                  {link.label}
                </a>
              </motion.li>
            ))}
            <motion.li variants={navItem} className="flex items-center gap-1 pl-4 border-l border-outline-variant">
              {locales.map((loc) => (
                <button
                  key={loc}
                  onClick={() => changeLocale(loc)}
                  className={`font-label-mono text-caption px-2 py-1 rounded uppercase transition-colors ${
                    loc === locale
                      ? "text-primary-container bg-surface-container-high"
                      : "text-on-surface-variant hover:text-secondary"
                  }`}
                >
                  {loc}
                </button>
              ))}
            </motion.li>
          </ul>
        </div>
      </motion.nav>

      <header className="md:hidden fixed top-0 w-full z-50 flex justify-between items-center px-margin-mobile h-20 bg-background/80 backdrop-blur-lg border-b border-white/10">
        <a href="/" className="flex items-center gap-2 font-headline-md text-headline-md font-bold tracking-tighter text-primary">
          <LuTerminal size={24} />
          JOÃO.DEV
        </a>
        <button
          onClick={() => setIsOpen(true)}
          className="text-primary hover:text-secondary transition-colors"
          aria-label="Open menu"
        >
          <FaBars size={24} />
        </button>
      </header>

      {isOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-background/95 backdrop-blur-lg flex flex-col items-center justify-center text-white">
          <button
            className="absolute top-6 right-6 text-primary text-3xl"
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
          >
            <FaTimes />
          </button>

          <nav className="flex flex-col gap-6 text-lg items-center">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`font-label-mono text-label-mono ${
                  isActive(link.href) ? "text-primary font-bold" : "text-on-surface-variant"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 mt-10">
            {locales.map((loc) => (
              <button
                key={loc}
                onClick={() => changeLocale(loc)}
                className={`font-label-mono text-caption px-3 py-1 rounded uppercase transition-colors ${
                  loc === locale
                    ? "text-primary-container bg-surface-container-high"
                    : "text-on-surface-variant hover:text-secondary"
                }`}
              >
                {loc}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
