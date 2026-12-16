import { notFound, redirect } from "next/navigation";
import { dictionaries } from "../../i18n";

export function generateStaticParams() {
  return Object.keys(dictionaries).map((locale) => ({ locale }));
}

export default async function LocalizedServices({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!Object.hasOwn(dictionaries, locale)) notFound();
  redirect(`/${locale}#services`);
}
