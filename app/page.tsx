"use client";

import { useEffect } from "react";

function detectLocale() {
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const language of languages) {
    const base = language.toLowerCase().split("-")[0];
    if (base === "es" || base === "pt" || base === "en") return base;
  }
  return "en";
}

export default function RootPage() {
  useEffect(() => {
    window.location.replace(`/${detectLocale()}`);
  }, []);
  return null;
}
