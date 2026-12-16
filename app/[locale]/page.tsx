import { notFound } from "next/navigation";
import Home from "../HomeView";
import { dictionaries, type Locale } from "../i18n";

export function generateStaticParams() { return Object.keys(dictionaries).map((locale) => ({ locale })); }

export default async function LocalizedHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!(locale in dictionaries)) notFound();
  return <Home locale={locale as Locale} />;
}
