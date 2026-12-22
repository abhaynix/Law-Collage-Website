"use client";

import Image from 'next/image';
import { useLanguage } from "@/i18n/LanguageProvider";

export default function PageLoading() {
  const { t } = useLanguage();
  return (
    <div role="status" aria-live="polite" className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm transition-opacity duration-300">
      <Image
        src="https://ik.imagekit.io/sk67opnzi/logo.jpeg"
        alt={t("common.loading")}
        width={56}
        height={70}
        className="animate-bounce mb-4 drop-shadow rounded-full border-2 border-blue-200"
      />
      <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-2"></div>
      <span className="text-blue-900 font-semibold text-base animate-pulse">{t("common.loading")}</span>
    </div>
  );
}
