"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Blocks, BrainCircuit, Cloud, MapPin, MonitorSmartphone, Server, ShieldCheck } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { dictionaries, getProjects, localeLabels, type Locale } from "./i18n";
import ProjectsCarousel from "./ProjectsCarousel";
import ProjectCard from "./ProjectCard";
import ServicesSection from "./ServicesSection";
import SmoothScroll from "./SmoothScroll";
import SocialFab from "./SocialFab";
import Stack from "./Stack";
import Footer from "./Footer";

const capabilityIcons = [Blocks, MonitorSmartphone, Server, Cloud, BrainCircuit, ShieldCheck];

export default function HomeView({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale];
  const translatedProjects = getProjects(locale);
  const role = {
    en: "Full-stack software developer",
    es: "Desarrollador de software full-stack",
    pt: "Desenvolvedor de software full-stack",
  }[locale];

  const [activeSection, setActiveSection] = useState("about");
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; top: number; width: number } | null>(null);

  useEffect(() => {
    const ids = ["about", "work", "capabilities", "services"];
    const update = () => {
      const marker = window.innerHeight * 0.45;
      let current = ids[0];
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= marker) current = id;
      }
      setActiveSection(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const update = () => {
      const element = linkRefs.current[activeSection];
      if (!element) return;
      setIndicator({
        left: element.offsetLeft,
        top: element.offsetTop + element.offsetHeight + 4,
        width: element.offsetWidth,
      });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [activeSection]);

  return (
    <div id="top">
      <SmoothScroll />
      <nav className="nav" aria-label={copy.nav.main}>
        <a className="wordmark" href="#top" aria-label="Jose Manuel Fernández home">
          <Image src="/profile.jpeg" alt="Jose Manuel Fernández" width={40} height={40} className="wordmark-avatar" />
          <span>&lt;</span>JMF<span>/&gt;</span>
        </a>
        <div className="nav-links">
          <span
            className="nav-indicator"
            style={{
              transform: `translateX(${indicator?.left ?? 0}px)`,
              top: indicator?.top ?? 0,
              width: indicator?.width ?? 0,
              opacity: indicator ? 1 : 0,
            }}
          />
          {([
            ["about", copy.nav.about],
            ["work", copy.nav.work],
            ["capabilities", copy.nav.capabilities],
            ["services", copy.nav.services],
          ] as const).map(([id, label]) => (
            <a
              key={id}
              ref={(element) => { linkRefs.current[id] = element; }}
              href={`#${id}`}
              aria-current={activeSection === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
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

      <main>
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

      </main>
      <Footer locale={locale} />
      <SocialFab locale={locale} />
    </div>
  );
}
