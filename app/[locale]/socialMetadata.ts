import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { languages, type Locale } from "../i18n";

export type LocaleProps = { params: Promise<{ locale: string }> };

export async function routeLocale(params: LocaleProps["params"]) {
  const { locale } = await params;
  const language = languages.find(item => item.locale === locale);
  if (!language) notFound();
  return language.locale;
}

type Preview = {
  title?: string;
  description: string;
  imagePath: string;
  alt: string;
  suffix?: "/services";
};

export function socialMetadata(locale: Locale, preview: Preview): Metadata {
  const { title, description, imagePath, alt, suffix = "" } = preview;
  const url = `/${locale}${suffix}`;
  const ogLocales = { en: "en_US", es: "es_419", pt: "pt_BR" };
  const image = { url: imagePath, width: 1200, height: 630, type: "image/png", alt };

  return {
    ...(title && { title }),
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(languages.map(item => [item.lang, `/${item.locale}${suffix}`])),
        "x-default": suffix ? "/en/services" : "/",
      },
    },
    openGraph: {
      type: "website",
      images: [image],
      url,
      description,
      locale: ogLocales[locale],
      alternateLocale: languages.filter(item => item.locale !== locale).map(item => ogLocales[item.locale]),
    },
    twitter: { card: "summary_large_image", description, images: [image] },
  };
}
