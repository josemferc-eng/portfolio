import { LayoutDashboard, Mail, MessageCircle, MessagesSquare, Workflow } from "lucide-react";
import { dictionaries, type Locale } from "./i18n";
import { WhatsAppIcon } from "./SocialIcons";
import { contact } from "./contact";

const servicesCopy = {
  es: {
    eyebrow: "Servicios para ti",
    title: "¿Qué tarea te gustaría",
    emphasis: "automatizar?",
    intro: "Te ayudo a responder consultas, gestionar reservas y dar seguimiento a cada pedido con las herramientas que ya usas.",
    invite: "Cuéntame qué te quita tiempo y vemos juntos por dónde empezar.",
    start: "Hablar por WhatsApp",
    email: "Enviar un email",
    message: "Hola, Jose. Me gustaría automatizar una tarea de mi negocio. ¿Podemos revisar cómo la hacemos hoy?",
  },
  pt: {
    eyebrow: "Serviços para você",
    title: "Qual tarefa você gostaria de",
    emphasis: "automatizar?",
    intro: "Ajudo você a responder dúvidas, gerenciar agendamentos e acompanhar cada pedido com as ferramentas que já usa.",
    invite: "Me conte o que toma seu tempo e vamos descobrir juntos por onde começar.",
    start: "Falar pelo WhatsApp",
    email: "Enviar um e-mail",
    message: "Olá, Jose! Gostaria de automatizar uma tarefa da minha empresa. Podemos conversar sobre como ela funciona hoje?",
  },
  en: {
    eyebrow: "Services for you",
    title: "What task would you like to",
    emphasis: "automate?",
    intro: "I help you answer customer questions, manage bookings and track orders with the tools you already use.",
    invite: "Tell me what takes up your time and we’ll find a place to start together.",
    start: "Chat on WhatsApp",
    email: "Send an email",
    message: "Hi Jose, I’d like to automate a task in my business. Can we talk about how it works today?",
  },
};

const icons = [MessageCircle, MessagesSquare, Workflow, LayoutDashboard];

export default function ServicesSection({ locale }: { locale: Locale }) {
  const text = servicesCopy[locale];
  const message = encodeURIComponent(text.message);
  const email = `mailto:${contact.email}?subject=${encodeURIComponent(text.eyebrow)}&body=${message}`;

  return (
    <section className="section shell business-services" id="services" tabIndex={-1} aria-labelledby="services-title">
      <header id="contact">
        <p className="eyebrow">{text.eyebrow}</p>
        <h2 id="services-title">{text.title} <em>{text.emphasis}</em></h2>
        <p className="services-hero-copy">{text.intro}</p>
        <p className="service-invite">{text.invite}</p>
        <div className="service-actions">
          <a href={`${contact.whatsapp}?text=${message}`} target="_blank" rel="noreferrer"
            aria-label={text.start} title={text.start}>
            <WhatsAppIcon />
          </a>
          <a href={email} aria-label={text.email} title={text.email}>
            <Mail aria-hidden="true" size={25} strokeWidth={1.8} />
          </a>
        </div>
      </header>
      <div className="services-grid">
        {dictionaries[locale].localizedServices.map((service, index) => {
          const Icon = icons[index];
          return (
            <article className="service-card" key={service.number}>
              <Icon aria-hidden="true" size={24} strokeWidth={1.7} />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
