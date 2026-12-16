"use client";

import { useEffect, useState } from "react";
import { LayoutDashboard, Mail, MessagesSquare, Mic, MoreVertical, Paperclip, Search, Smile, Video, Workflow } from "lucide-react";
import { dictionaries, type Locale } from "./i18n";
import { WhatsAppIcon } from "./SocialIcons";
import { WorkflowDemo, OrdersDemo } from "./BusinessDemos";
import { contact } from "./contact";

const servicesCopy = {
  es: {
    eyebrow: "Servicios para ti",
    title: "¿Qué tarea te gustaría",
    emphasis: "automatizar?",
    intro: "Desarrollo soluciones a medida para atender a tus clientes, conectar tus herramientas y simplificar la gestión de tu negocio.",
    invite: "¿Tienes otra idea en mente?",
    detail: "Cuéntame qué necesitas y veamos cómo hacerlo realidad.",
    start: "Hablar por WhatsApp",
    email: "Enviar un email",
    message: "Hola, Jose. Tengo una idea para mi negocio y me gustaría conversar contigo.",
    demoLabel: "En acción",
    whatsappName: "Atención al cliente",
    whatsappOnline: "en línea",
    whatsappPlaceholder: "Escribe un mensaje",
    appointmentTimes: ["09:00", "11:30", "15:00"],
    appointmentPrompt: "Horarios disponibles",
    widgetPrompt: "¿En qué te ayudo?",
    widgetOptions: ["Precios", "Cómo funciona", "Hablar con el equipo"],
    widgetPlaceholder: "Escribe tu consulta",
    integrationsName: "Flujo de seguimiento",
    systemsName: "Panel operativo",
    search: "Buscar",
    today: "Hoy",
    whatsappDemo: ["Hola, ¿tienen citas para el viernes?", "Sí, ¿qué hora prefieres?", "{time}", "¡Listo! Tu cita es el viernes a las {time}."],
    widgetDemo: ["Hola, tengo una consulta sobre sus servicios.", "Puedo ayudarte con precios, funcionamiento o conectarte con el equipo.", "Me gustaría saber más sobre {option}.", "Perfecto. He enviado tu solicitud al equipo y te responderemos pronto."],
  },
  pt: {
    eyebrow: "Serviços para você",
    title: "Qual tarefa você gostaria de",
    emphasis: "automatizar?",
    intro: "Desenvolvo soluções sob medida para atender seus clientes, conectar suas ferramentas e simplificar a gestão do seu negócio.",
    invite: "Tem outra ideia em mente?",
    detail: "Conte o que você precisa e vamos pensar juntos em como tirar sua ideia do papel.",
    start: "Falar pelo WhatsApp",
    email: "Enviar um e-mail",
    message: "Olá, Jose! Tenho uma ideia para o meu negócio e gostaria de conversar com você.",
    demoLabel: "Na prática",
    whatsappName: "Atendimento",
    whatsappOnline: "online",
    whatsappPlaceholder: "Digite uma mensagem",
    appointmentTimes: ["09:00", "11:30", "15:00"],
    appointmentPrompt: "Horários disponíveis",
    widgetPrompt: "Como posso ajudar?",
    widgetOptions: ["Preços", "Como funciona", "Falar com a equipe"],
    widgetPlaceholder: "Digite sua dúvida",
    integrationsName: "Fluxo de acompanhamento",
    systemsName: "Painel operacional",
    search: "Pesquisar",
    today: "Hoje",
    whatsappDemo: ["Olá! Tem horário para sexta-feira?", "Sim! Qual horário você prefere?", "{time}", "Agendamento confirmado para sexta às {time}."],
    widgetDemo: ["Olá, tenho uma dúvida sobre os serviços.", "Posso ajudar com preços, funcionamento ou encaminhar você para a equipe.", "Gostaria de saber mais sobre {option}.", "Perfeito. Enviei sua solicitação para a equipe e responderemos em breve."],
  },
  en: {
    eyebrow: "Services for you",
    title: "What task would you like to",
    emphasis: "automate?",
    intro: "I build custom software to help you serve customers, connect your tools and manage day-to-day operations.",
    invite: "Have another idea in mind?",
    detail: "Tell me what you need and we’ll explore how to make it happen.",
    start: "Chat on WhatsApp",
    email: "Send an email",
    message: "Hi Jose, I have an idea for my business and would like to discuss it with you.",
    demoLabel: "In action",
    whatsappName: "Customer support",
    whatsappOnline: "online",
    whatsappPlaceholder: "Type a message",
    appointmentTimes: ["09:00", "11:30", "15:00"],
    appointmentPrompt: "Available times",
    widgetPrompt: "How can I help?",
    widgetOptions: ["Pricing", "How it works", "Talk to the team"],
    widgetPlaceholder: "Type your question",
    integrationsName: "Follow-up workflow",
    systemsName: "Operations dashboard",
    search: "Search",
    today: "Today",
    whatsappDemo: ["Hi, any openings this Friday?", "Yes! Which time works for you?", "{time}", "You’re booked for Friday at {time}."],
    widgetDemo: ["Hi, I have a question about your services.", "I can help with pricing, setup or connect you with the team.", "I’d like to know more about {option}.", "Thanks. I’ve sent your request to the team and they’ll follow up shortly."],
  },
};

const modes = ["whatsapp", "widget", "integrations", "systems"] as const;
type DemoMode = typeof modes[number];
const icons = [WhatsAppIcon, MessagesSquare, Workflow, LayoutDashboard];

function WhatsAppWeb({ text, step, time, choose }: {
  text: typeof servicesCopy[Locale];
  step: number;
  time: string;
  choose: (time: string) => void;
}) {
  return (
    <div className="wa-web">
      <div className="wa-inbox" aria-hidden="true">
        <strong><WhatsAppIcon /> WhatsApp</strong>
        <span><Search />{text.search}</span>
        {[text.whatsappName, "Ana Silva", "Carlos Lima", "Sofia Dias"].map((name, i) => (
          <div key={name}>
            <b>{i === 0 ? "JM" : name[0]}</b>
            <span>{name}<small>{i === 0 ? text.whatsappDemo[Math.min(step, 3)].replace("{time}", time) : null}</small></span>
          </div>
        ))}
      </div>
      <div className="wa-chat">
        <div className="wa-bar">
          <b>JM</b><span>{text.whatsappName}<small>{text.whatsappOnline}</small></span>
          <Video /><Search /><MoreVertical />
        </div>
        <div className="wa-thread">
          <span>{text.today}</span>
          {text.whatsappDemo.slice(0, step + 1).map((message, i) => (
            <div key={message} className={i % 2 === 0 ? "wa-sent" : "wa-received"}>
              {message.replace("{time}", time)}
              <small>10:32 {i % 2 === 0 && <em>✓✓</em>}</small>
              {i === 1 && step === 1 && (
                <div className="wa-times" role="group" aria-label={text.appointmentPrompt}>
                  {text.appointmentTimes.map(slot => (
                    <button key={slot} type="button" onClick={() => choose(slot)}>{slot}</button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="wa-bar"><Smile /><Paperclip /><span>{text.whatsappPlaceholder}</span><Mic /></div>
      </div>
    </div>
  );
}

export default function ServicesSection({ locale }: { locale: Locale }) {
  const text = servicesCopy[locale];
  const services = dictionaries[locale].localizedServices;
  const [selection, setSelection] = useState<DemoMode>("whatsapp");
  const [demoMode, setDemoMode] = useState<DemoMode>("whatsapp");
  const active = services[modes.indexOf(selection)];

  useEffect(() => {
    if (selection === demoMode) return;
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 150;
    const timer = window.setTimeout(() => setDemoMode(selection), delay);
    return () => window.clearTimeout(timer);
  }, [selection, demoMode]);

  const [messageStep, setMessageStep] = useState(0);
  const [selectedTime, setSelectedTime] = useState("11:30");
  const [selectedWidgetOption, setSelectedWidgetOption] = useState(text.widgetOptions[0]);
  const message = encodeURIComponent(text.message);
  const email = `mailto:${contact.email}?subject=${encodeURIComponent(text.eyebrow)}&body=${message}`;
  const demoMessages = demoMode === "whatsapp" ? text.whatsappDemo : text.widgetDemo;
  const lastStep = demoMode === "integrations" ? 5 : demoMode === "systems" ? 4 : demoMessages.length - 1;
  useEffect(() => {
    setMessageStep(0);
    setSelectedTime("11:30");
    setSelectedWidgetOption(text.widgetOptions[0]);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setMessageStep(lastStep);
      return;
    }
    const timer = window.setInterval(() => {
      setMessageStep(step => (step + 1) % (lastStep + 4));
    }, demoMode === "widget" || demoMode === "whatsapp" ? 1900 : 1600);
    return () => window.clearInterval(timer);
  }, [demoMode, lastStep, text]);

  return (
    <section className="section shell business-services" id="services" tabIndex={-1} aria-labelledby="services-title">
      <header>
        <p className="eyebrow">{text.eyebrow}</p>
        <h2 id="services-title">{text.title} <em>{text.emphasis}</em></h2>
        <p className="services-hero-copy">{text.intro}</p>
      </header>
      <div className="service-picker">
        <div className="service-options" role="group" aria-label={text.demoLabel}>
          {modes.map((mode, index) => {
            const Icon = icons[index];
            const service = services[index];
            const selected = selection === mode;
            return (
              <button key={mode} type="button" aria-pressed={selected} aria-controls="service-preview"
                onClick={() => setSelection(mode)}>
                <Icon aria-hidden="true" size={22} />
                <span>{service.title}</span>
                <span className="service-description" aria-hidden={!selected}>
                  <span>{service.description}</span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="service-mobile-detail" aria-live="polite">{active.description}</p>
      </div>
      <div id="service-preview" className="service-demo-stage" data-changing={selection !== demoMode}
        role="group" aria-label={active.title}>
        <div className="service-demo-laptop">
          <div className="service-demo-laptop-display">
            <div className="service-demo-browser">
              <div className="service-demo-browser-bar">
                <span /><span /><span />
                <small>{demoMode === "whatsapp" ? "web.whatsapp.com" : "your-business.com"}</small>
              </div>
              {demoMode === "whatsapp" ? (
                <WhatsAppWeb text={text} step={messageStep} time={selectedTime}
                  choose={time => { setSelectedTime(time); setMessageStep(2); }} />
              ) : demoMode === "integrations" ? (
                <WorkflowDemo locale={locale} title={text.integrationsName} step={messageStep} />
              ) : demoMode === "systems" ? (
                <OrdersDemo locale={locale} title={text.systemsName} step={messageStep} />
              ) : (
                <div className="service-demo-browser-page">
                  <div className="service-demo-browser-brand" />
                  <div className="service-demo-browser-lines"><i /><i /><i /></div>
                  <div className="service-demo-browser-content"><i /><i /><i /></div>
                  <div className="service-demo-widget">
                    <div className="service-demo-widget-head">
                      <MessagesSquare aria-hidden="true" size={15} />
                      <span>Chat</span>
                    </div>
                    <div className={messageStep === 1 ? "service-demo-messages has-widget-options" : "service-demo-messages"}>
                      {demoMessages.slice(0, messageStep + 1).map((messageText, index) => (
                        <p className={index % 2 === 0 ? "service-demo-message customer" : "service-demo-message bot"} key={`${demoMode}-${index}-${messageText}`}>
                          {messageText.replace("{option}", selectedWidgetOption)}
                        </p>
                      ))}
                    </div>
                    {messageStep === 1 && (
                      <div className="service-demo-widget-options" role="group" aria-label={text.widgetPrompt}>
                        <span>{text.widgetPrompt}</span>
                        {text.widgetOptions.map((option) => (
                          <button type="button" key={option} className={selectedWidgetOption === option ? "active" : ""} onClick={() => { setSelectedWidgetOption(option); setMessageStep(2); }}>
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                    <div className="service-demo-widget-composer"><span>{text.widgetPlaceholder}</span><MessagesSquare aria-hidden="true" size={13} /></div>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="service-demo-laptop-base" aria-hidden="true" />
        </div>
      </div>
      <div className="service-invite" id="contact">
        <div>
          <h3>{text.invite}</h3>
          <p>{text.detail}</p>
        </div>
        <div className="service-actions">
          <a href={`${contact.whatsapp}?text=${message}`} target="_blank" rel="noreferrer"
            aria-label={text.start} title={text.start}>
            <WhatsAppIcon />
          </a>
          <a href={email} aria-label={text.email} title={text.email}>
            <Mail aria-hidden="true" size={25} strokeWidth={1.8} />
          </a>
        </div>
      </div>
    </section>
  );
}
