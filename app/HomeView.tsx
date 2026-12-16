"use client";

import Image from "next/image";
import { Blocks, BrainCircuit, Cloud, Mail, MapPin, MonitorSmartphone, Server, ShieldCheck } from "lucide-react";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "./SocialIcons";
import LanguageSwitcher from "./LanguageSwitcher";
import { dictionaries, getProjects, localeLabels, type Locale } from "./i18n";
import ProjectsCarousel from "./ProjectsCarousel";
import ProjectCard from "./ProjectCard";
import ServicesSection from "./ServicesSection";
import Stack from "./Stack";

const capabilityIcons = [Blocks, MonitorSmartphone, Server, Cloud, BrainCircuit, ShieldCheck];

export default function HomeView({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale];
  const translatedProjects = getProjects(locale);
  const role = {
    en: "Full-stack software developer",
    es: "Desarrollador de software full-stack",
    pt: "Desenvolvedor de software full-stack",
  }[locale];

  return (
    <main id="top">
      <nav className="nav shell" aria-label={copy.nav.main}>
        <a className="wordmark" href="#top" aria-label="Jose Manuel Fernández home">
          <Image src="/profile.jpeg" alt="Jose Manuel Fernández" width={40} height={40} className="wordmark-avatar" />
          <span>&lt;</span>JMF<span>/&gt;</span>
        </a>
        <div className="nav-links">
          <a href="#about">{copy.nav.about}</a>
          <a href="#work">{copy.nav.work}</a>
          <a href="#capabilities">{copy.nav.capabilities}</a>
          <a href="#services">{copy.nav.services}</a>
          <LanguageSwitcher
            current={locale}
            ariaLabel="Language"
            items={[
              { locale: "en", label: localeLabels.en, href: "/en" },
              { locale: "es", label: localeLabels.es, href: "/es" },
              { locale: "pt", label: localeLabels.pt, href: "/pt" },
            ]}
          />
        </div>
      </nav>

      <section className="hero shell" id="about">
        <div className="intro">
          <div className="status">
            <span><i aria-hidden="true" />{copy.available}</span>
            <span aria-hidden="true">·</span>
            <span><MapPin size={14} aria-hidden="true" />São Paulo, {locale === "en" ? "Brazil" : "Brasil"}</span>
          </div>
          <h1>Jose Manuel<br/>Fernández<span>.</span></h1>
          <h2>{role}</h2>
          <p>{copy.aboutP1}</p>
          <p>{copy.aboutP2}</p>
        </div>
        <Stack />
      </section>

      <section className="work shell" id="work">
        <header className="section-heading">
          <div>
            <p className="eyebrow">{copy.selectedWork}</p>
            <h2>{copy.workTitle} <em>{copy.workEmphasis}</em></h2>
          </div>
        </header>
        <ProjectsCarousel
          locale={locale}
          label={copy.nav.work}
          labels={translatedProjects.map((project) => project.title)}
        >
          {translatedProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </ProjectsCarousel>
      </section>

      <section className="section capabilities-section" id="capabilities">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{copy.capabilitiesEyebrow}</p>
              <h2>{copy.capabilitiesTitle} <em>{copy.capabilitiesEmphasis}</em></h2>
            </div>
          </div>
          <div className="capabilities-grid">
            {copy.localizedCapabilities.map((cap, index) => {
              const Icon = capabilityIcons[index];
              return (
                <article key={cap.label} className="service-card">
                  <Icon aria-hidden="true" size={24} strokeWidth={1.7} />
                  <h3>{cap.label}</h3>
                  <p>{cap.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ServicesSection locale={locale} />

      <footer className="contact-footer">
        <a className="footer-name" href="#top">Jose Manuel Fernández ↑</a>
        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/jose-manuel-fern%C3%A1ndez-carb%C3%B3-43582244a/" target="_blank" rel="noreferrer">
            <LinkedInIcon /> LinkedIn
          </a>
          <a href="https://github.com/josemcarbo" target="_blank" rel="noreferrer">
            <GitHubIcon /> GitHub
          </a>
          <a href="https://wa.me/5515981611012" target="_blank" rel="noreferrer">
            <WhatsAppIcon /> WhatsApp
          </a>
          <a href="mailto:josemfer.c@gmail.com">
            <Mail aria-hidden="true" size={20} /> {copy.emailMe}
          </a>
        </div>
        <a href="#work">{copy.nav.work}</a>
      </footer>
    </main>
  );
}
