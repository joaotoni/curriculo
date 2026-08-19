import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { useTranslation } from "@/lib/i18n";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="w-full py-section-gap px-margin-mobile md:px-gutter flex flex-col md:flex-row justify-between items-center gap-unit bg-surface-container-lowest border-t border-outline-variant mt-auto">
      <p className="font-body-md text-body-md text-on-surface-variant text-center md:text-left">
        © {year} João Antonio. {t.footer.tagline}
      </p>
      <ul className="flex flex-wrap justify-center gap-6 mt-4 md:mt-0">
        <li>
          <a
            href="https://github.com/joaotoni"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-label-mono text-label-mono text-on-surface-variant hover:text-secondary transition-colors"
          >
            <FaGithub size={16} /> GitHub
          </a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/joaotoni/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-label-mono text-label-mono text-on-surface-variant hover:text-secondary transition-colors"
          >
            <FaLinkedin size={16} /> LinkedIn
          </a>
        </li>
        <li>
          <a
            href="https://wa.me/5562998671605"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-label-mono text-label-mono text-on-surface-variant hover:text-secondary transition-colors"
          >
            <FaWhatsapp size={16} /> WhatsApp
          </a>
        </li>
        <li>
          <a
            href="mailto:joaoantoniomartinst@gmail.com"
            className="flex items-center gap-2 font-label-mono text-label-mono text-on-surface-variant hover:text-secondary transition-colors"
          >
            <FaEnvelope size={16} /> Email
          </a>
        </li>
      </ul>
    </footer>
  );
}
