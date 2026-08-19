import { LuFileDown } from "react-icons/lu";
import { useTranslation } from "@/lib/i18n";

export default function DownloadCvPdf() {
  const { t, locale } = useTranslation();

  return (
    <a
      href={`/curriculo-${locale}.pdf`}
      download
      className="inline-flex items-center gap-2 px-6 py-3 rounded bg-primary-container text-on-primary-container font-label-mono text-label-mono font-bold transition-transform hover:scale-105 active:scale-95 hover:shadow-[0_0_20px_rgba(0,245,255,0.4)]"
    >
      <LuFileDown size={18} />
      {t.common.downloadCv}
    </a>
  );
}
