import HomeView from "../../HomeView";
import { languages } from "../../i18n";
import { routeLocale, socialMetadata, type LocaleProps } from "../socialMetadata";

const previews = {
  pt: {
    title: "Automação e soluções digitais para sua empresa",
    description: "Automatize o atendimento pelo WhatsApp, receba solicitações de agendamento e conecte as ferramentas que sua empresa já utiliza.",
    alt: "Menos tarefas repetitivas. Mais tempo para seu negócio. Exemplo de agendamento pelo WhatsApp com três horários disponíveis. Jose Manuel Fernández.",
  },
  es: {
    title: "Automatización y soluciones digitales para tu negocio",
    description: "Automatiza la atención por WhatsApp, recibe solicitudes de reserva y conecta las herramientas que ya usas en tu negocio.",
    alt: "Menos tareas repetitivas. Más tiempo para tu negocio. Ejemplo de una reserva por WhatsApp con tres horarios disponibles. Jose Manuel Fernández.",
  },
  en: {
    title: "Automation and digital solutions for your business",
    description: "Automate customer support on WhatsApp, receive booking requests and connect the tools your business already uses.",
    alt: "Fewer repetitive tasks. More time for your business. A sample WhatsApp conversation offers three appointment times. Jose Manuel Fernández.",
  },
};

export function generateStaticParams() {
  return languages.map(({ locale }) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleProps) {
  const locale = await routeLocale(params);
  return socialMetadata(locale, {
    ...previews[locale],
    imagePath: `/og/services-${locale}.png`,
    suffix: "/services",
  });
}

export default async function LocalizedServices({ params }: LocaleProps) {
  const locale = await routeLocale(params);
  return <HomeView locale={locale} startAtServices />;
}
