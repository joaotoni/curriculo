import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  i18n: {
    locales: ["pt", "en", "es"],
    defaultLocale: "pt",
  },
};

export default nextConfig;
