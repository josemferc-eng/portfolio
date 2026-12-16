"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, LayoutDashboard, Mail, MessageCircle, MessagesSquare, Mic, MoreVertical, Paperclip, Phone, Smile, Video, Workflow } from "lucide-react";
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
    demoLabel: "En acción",
    demoTitle: "Míralo en acción",
    demoIntro: "Una conversación puede convertirse en un flujo que responde, recopila información y ayuda a tu equipo.",
    whatsappTab: "Bot de WhatsApp",
    widgetTab: "Widget web",
    whatsappName: "Atención al cliente",
    whatsappOnline: "en línea",
    whatsappPlaceholder: "Escribe un mensaje",
    appointmentTimes: ["09:00", "11:30", "15:00"],
    appointmentPrompt: "Horarios disponibles",
    widgetPrompt: "¿En qué te ayudo?",
    widgetOptions: ["Precios", "Cómo funciona", "Hablar con el equipo"],
    widgetPlaceholder: "Escribe tu consulta",
    demo: [
      ["Hola, ¿tienen un horario disponible este viernes?", "Sí. Estos son los horarios disponibles para el viernes.", "Perfecto. Me gustaría reservar a las {time}.", "Listo. Tu cita quedó reservada para el viernes a las {time}."],
      ["¿Qué incluye este servicio?", "Puedo responder las preguntas frecuentes y derivarte con el equipo.", "Quiero hablar con una persona."],
      ["Envié una consulta desde la web.", "La solicitud crea un contacto y avisa al equipo por WhatsApp o email.", "Así nadie pierde el seguimiento."],
      ["¿Cómo puedo ver los pedidos pendientes?", "El panel reúne pedidos, pagos y tareas en un solo lugar.", "Quiero filtrar los pedidos de hoy."],
    ],
    widgetDemo: ["Hola, tengo una consulta sobre sus servicios.", "Puedo ayudarte con precios, funcionamiento o conectarte con el equipo.", "Me gustaría saber más sobre {option}.", "Perfecto. He enviado tu solicitud al equipo y te responderemos pronto."],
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
    demoLabel: "Na prática",
    demoTitle: "Veja como funciona",
    demoIntro: "Uma conversa pode se transformar em um fluxo que responde, coleta informações e ajuda sua equipe.",
    whatsappTab: "Bot de WhatsApp",
    widgetTab: "Widget para sites",
    whatsappName: "Atendimento",
    whatsappOnline: "online",
    whatsappPlaceholder: "Digite uma mensagem",
    appointmentTimes: ["09:00", "11:30", "15:00"],
    appointmentPrompt: "Horários disponíveis",
    widgetPrompt: "Como posso ajudar?",
    widgetOptions: ["Preços", "Como funciona", "Falar com a equipe"],
    widgetPlaceholder: "Digite sua dúvida",
    demo: [
      ["Olá, vocês têm horário disponível nesta sexta-feira?", "Sim. Estes são os horários disponíveis para sexta-feira.", "Perfeito. Gostaria de agendar às {time}.", "Pronto. Seu agendamento ficou para sexta-feira às {time}."],
      ["O que está incluído neste serviço?", "Posso responder dúvidas frequentes e encaminhar você para a equipe.", "Quero falar com uma pessoa."],
      ["Enviei uma dúvida pelo site.", "O pedido cria um contato e avisa a equipe pelo WhatsApp ou e-mail.", "Assim ninguém perde o acompanhamento."],
      ["Como vejo os pedidos pendentes?", "O painel reúne pedidos, pagamentos e tarefas em um só lugar.", "Quero filtrar os pedidos de hoje."],
    ],
    widgetDemo: ["Olá, tenho uma dúvida sobre os serviços.", "Posso ajudar com preços, funcionamento ou encaminhar você para a equipe.", "Gostaria de saber mais sobre {option}.", "Perfeito. Enviei sua solicitação para a equipe e responderemos em breve."],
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
    demoLabel: "In action",
    demoTitle: "See it in action",
    demoIntro: "A conversation can become a flow that answers questions, collects information and helps your team move faster.",
    whatsappTab: "WhatsApp bot",
    widgetTab: "Website widget",
    whatsappName: "Customer support",
    whatsappOnline: "online",
    whatsappPlaceholder: "Type a message",
    appointmentTimes: ["09:00", "11:30", "15:00"],
    appointmentPrompt: "Available times",
    widgetPrompt: "How can I help?",
    widgetOptions: ["Pricing", "How it works", "Talk to the team"],
    widgetPlaceholder: "Type your question",
    demo: [
      ["Hi, do you have an opening this Friday?", "Yes. These are the available times for Friday.", "Great. I’d like to book at {time}.", "Done. Your appointment is booked for Friday at {time}."],
      ["What does this service include?", "I can answer common questions and hand the conversation to your team.", "I’d like to speak with someone."],
      ["I sent a question from the website.", "The request creates a contact and alerts your team by WhatsApp or email.", "That keeps the follow-up in one place."],
      ["How can I see pending orders?", "The dashboard brings orders, payments and tasks together.", "I want to filter today’s orders."],
    ],
    widgetDemo: ["Hi, I have a question about your services.", "I can help with pricing, setup or connect you with the team.", "I’d like to know more about {option}.", "Thanks. I’ve sent your request to the team and they’ll follow up shortly."],
  },
};

const icons = [MessageCircle, MessagesSquare, Workflow, LayoutDashboard];

export default function ServicesSection({ locale }: { locale: Locale }) {
  const text = servicesCopy[locale];
  const [demoMode, setDemoMode] = useState<"whatsapp" | "widget">("whatsapp");
  const [messageStep, setMessageStep] = useState(0);
  const [selectedTime, setSelectedTime] = useState("11:30");
  const [selectedWidgetOption, setSelectedWidgetOption] = useState(text.widgetOptions[0]);
  const message = encodeURIComponent(text.message);
  const email = `mailto:${contact.email}?subject=${encodeURIComponent(text.eyebrow)}&body=${message}`;
  const demoMessages = demoMode === "whatsapp" ? text.demo[0] : text.widgetDemo;

  useEffect(() => {
    setMessageStep(0);
    setSelectedTime("11:30");
    setSelectedWidgetOption(text.widgetOptions[0]);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setMessageStep(demoMessages.length - 1);
      return;
    }
    let timer = 0;
    const schedule = (step: number) => {
      timer = window.setTimeout(() => {
        if (step >= demoMessages.length - 1) {
          timer = window.setTimeout(() => {
            setMessageStep(0);
            schedule(0);
          }, 4800);
          return;
        }
        const next = step + 1;
        setMessageStep(next);
        schedule(next);
      }, 1900);
    };
    schedule(0);
    return () => window.clearTimeout(timer);
  }, [demoMode, demoMessages]);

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
      <section className="service-demo-section" aria-labelledby="service-demo-title">
        <div className="service-demo-copy">
          <p className="eyebrow">{text.demoLabel}</p>
          <h3 id="service-demo-title">{text.demoTitle}</h3>
          <p>{text.demoIntro}</p>
          <div className="service-demo-tabs" role="tablist" aria-label={text.demoLabel}>
            <button type="button" role="tab" aria-selected={demoMode === "whatsapp"} className={demoMode === "whatsapp" ? "active" : ""} onClick={() => setDemoMode("whatsapp")}>
              <WhatsAppIcon aria-hidden="true" />{text.whatsappTab}
            </button>
            <button type="button" role="tab" aria-selected={demoMode === "widget"} className={demoMode === "widget" ? "active" : ""} onClick={() => setDemoMode("widget")}>
              <MessagesSquare aria-hidden="true" size={17} />{text.widgetTab}
            </button>
          </div>
        </div>
        <div className="service-demo-stage" aria-live="polite">
          {demoMode === "whatsapp" ? (
            <div className="service-demo-phone" aria-label={text.whatsappTab}>
              <div className="service-demo-phone-shell">
                <div className="service-demo-phone-screen">
                  <div className="service-demo-phone-island" aria-hidden="true" />
                  <div className="service-demo-phone-statusbar" aria-hidden="true">
                    <span>9:41</span>
                    <span className="service-demo-phone-status-icons"><i /><i /><b /></span>
                  </div>
                  <div className="service-demo-phone-header">
                    <ArrowLeft aria-hidden="true" size={17} strokeWidth={2.2} />
                    <span className="service-demo-phone-avatar">JM</span>
                    <span className="service-demo-phone-contact"><strong>{text.whatsappName}</strong><small>{text.whatsappOnline}</small></span>
                    <span className="service-demo-phone-actions"><Video aria-hidden="true" size={15} /><Phone aria-hidden="true" size={15} /><MoreVertical aria-hidden="true" size={16} /></span>
                  </div>
                  <div className={demoMode === "whatsapp" && messageStep === 1 ? "service-demo-messages has-replies" : "service-demo-messages"}>
                    {demoMessages.slice(0, messageStep + 1).map((messageText, index) => (
                      <p className={index % 2 === 0 ? "service-demo-message customer" : "service-demo-message bot"} key={`${demoMode}-${index}-${messageText}`}>
                        {messageText.replace("{time}", selectedTime).replace("{option}", selectedWidgetOption)}
                        <span className="service-demo-message-meta">10:32 {index % 2 === 0 && <b>✓✓</b>}</span>
                      </p>
                    ))}
                  </div>
                  {demoMode === "whatsapp" && messageStep === 1 && (
                    <div className="service-demo-quick-replies" role="group" aria-label={text.appointmentPrompt}>
                      <span>{text.appointmentPrompt}</span>
                      {text.appointmentTimes.map((time) => (
                        <button type="button" key={time} className={selectedTime === time ? "active" : ""} aria-label={`${text.appointmentPrompt}: ${time}`} onClick={() => { setSelectedTime(time); setMessageStep(2); }}>
                          {time}
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="service-demo-phone-composer"><Smile aria-hidden="true" size={16} /><span>{text.whatsappPlaceholder}</span><Paperclip aria-hidden="true" size={16} /><Mic aria-hidden="true" size={16} /></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="service-demo-browser" aria-label={text.widgetTab}>
              <div className="service-demo-browser-bar"><span /><span /><span /><small>your-business.com</small></div>
              <div className="service-demo-browser-page">
                <div className="service-demo-browser-brand" />
                <div className="service-demo-browser-lines"><i /><i /><i /></div>
                <div className="service-demo-browser-content"><i /><i /><i /></div>
                <div className="service-demo-widget">
                  <div className="service-demo-widget-head"><MessagesSquare aria-hidden="true" size={15} /><span>Chat</span></div>
                  <div className={demoMode === "widget" && messageStep === 1 ? "service-demo-messages has-widget-options" : "service-demo-messages"}>
                    {demoMessages.slice(0, messageStep + 1).map((messageText, index) => (
                      <p className={index % 2 === 0 ? "service-demo-message customer" : "service-demo-message bot"} key={`${demoMode}-${index}-${messageText}`}>
                        {messageText.replace("{option}", selectedWidgetOption)}
                      </p>
                    ))}
                  </div>
                  {demoMode === "widget" && messageStep === 1 && (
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
            </div>
          )}
        </div>
      </section>
    </section>
  );
}
