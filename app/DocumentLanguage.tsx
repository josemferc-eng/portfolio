"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import type { ReactNode } from "react";
import { languages } from "./i18n";

export default function DocumentLanguage({ children }: { children: ReactNode }) {
  const segment = useSelectedLayoutSegment();
  const language = languages.find(({ locale }) => locale === segment);
  return <html lang={language?.lang ?? "en"}>{children}</html>;
}
