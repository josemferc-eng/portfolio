"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Blocks, BrainCircuit, Cloud, MapPin, MonitorSmartphone, Server, ShieldCheck } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { contactCopy, dictionaries, getProjects, menuCopy, type Locale } from "./i18n";
import ProjectsCarousel, { useProjectSelection } from "./ProjectsCarousel";
import ProjectCard from "./ProjectCard";
import ServicesSection from "./ServicesSection";
import SmoothScroll from "./SmoothScroll";
import SocialFab from "./SocialFab";
import Stack from "./Stack";
import Footer from "./Footer";

const capabilityIcons = [Blocks, MonitorSmartphone, Server, Cloud, BrainCircuit, ShieldCheck];
const capabilityProjects = [
  "lavalentina",
  "realtime-ai-conversations",
  "omnichannel-support-platform",
  "omnichannel-support-platform",
  "realtime-ai-conversations",
  "dstaff",
] as const;
const sections = ["about", "work", "capabilities", "services", "connect"] as const;
type Section = typeof sections[number];

function Availability({ locale }: { locale: Locale }) {
  return (
    <div className="status">
      <span><i aria-hidden="true" />{dictionaries[locale].available}</span>
      <span aria-hidden="true">·</span>
      <span><MapPin size={14} aria-hidden="true" />São Paulo, {locale === "en" ? "Brazil" : "Brasil"}</span>
    </div>
  );
}

export default function HomeView({ locale, startAtServices = false }: { locale: Locale; startAtServices?: boolean }) {
  const copy = dictionaries[locale];
  const translatedProjects = getProjects(locale);
  const { select: selectProject } = useProjectSelection();

  const menu = menuCopy[locale];
  const labels = { ...copy.nav, connect: menu.connect };
  const [activeSection, setActiveSection] = useState<Section>(startAtServices ? "services" : "about");
  const [servicesFirst, setServicesFirst] = useState(startAtServices);
  const [open, setOpen] = useState(false);
  const mobile = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; top: number; width: number } | null>(null);

  // The initial HTML puts services first. Restore the full page and align it
  // before the browser paints the hydrated layout, without a second navigation.
  useLayoutEffect(() => {
    if (!startAtServices) return;
    if (servicesFirst) {
      setServicesFirst(false);
      return;
    }
    const target = document.getElementById(location.hash.slice(1)) ?? document.getElementById("services");
    target?.scrollIntoView({ behavior: "instant" });
  }, [startAtServices, servicesFirst]);

  useEffect(() => {
    const update = () => {
      const marker = window.innerHeight * 0.45;
      let current: Section = "about";
      for (const id of sections) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= marker) current = id;
      }
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActiveSection(atEnd ? "connect" : current);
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
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    const outside = (event: Event) => {
      if (!mobile.current?.contains(event.target as Node)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  function navigate(event: MouseEvent<HTMLAnchorElement>, id: Section) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    setOpen(false);
    if (event.detail === 0) document.getElementById(id)?.focus({ preventScroll: true });
    // Lenis handles the click on window. Skip the browser's competing anchor jump.
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      event.preventDefault();
      const hash = `#${id}`;
      if (location.hash !== hash) history.pushState(history.state, "", hash);
    }
  }

  function openCapabilityProject(slug: string) {
    selectProject(slug);
    const work = document.getElementById("work");
    if (!work) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (location.hash !== "#work") history.pushState(history.state, "", "#work");
    work.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    requestAnimationFrame(() => document.querySelector<HTMLElement>(".projects-carousel")?.focus({ preventScroll: true }));
  }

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
        <a className="wordmark" href="#top" aria-label={`Jose Manuel Fernández · ${contactCopy[locale].home}`}>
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
          {sections.map((id) => (
            <a
              key={id}
              ref={(element) => { linkRefs.current[id] = element; }}
              href={`#${id}`}
              onClick={(event) => navigate(event, id)}
              aria-current={activeSection === id ? "location" : undefined}
            >
              {labels[id]}
            </a>
          ))}
          <LanguageSwitcher current={locale} section={activeSection} commercial={startAtServices} />
          <div className="mobile-nav" ref={mobile}>
            <button ref={toggle} className="menu-toggle" type="button"
              aria-label={open ? menu.close : menu.open}
              aria-expanded={open} aria-controls="mobile-panel"
              onClick={() => setOpen(value => !value)}>
              <span /><span /><span />
            </button>
            <div id="mobile-panel" className="mobile-panel" inert={!open} data-lenis-prevent="">
              {sections.map((id, index) => {
                const active = activeSection === id;
                const Direction = index < sections.indexOf(activeSection) ? ArrowUp : ArrowDown;
                return (
                  <a key={id} href={`#${id}`} aria-current={active ? "location" : undefined}
                    onClick={(event) => navigate(event, id)}
                    style={{ transitionDelay: open ? `${index * 35}ms` : "0ms" }}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    {labels[id]}
                    {!active && <Direction size={18} aria-hidden />}
                  </a>
                );
              })}
              <Availability locale={locale} />
            </div>
          </div>
        </div>
      </nav>

      <main className={servicesFirst ? "services-first" : undefined}>
      <section className="hero shell" id="about" tabIndex={-1}>
        <div className="intro">
          <Availability locale={locale} />
          <h1>Jose Manuel<br/>Fernández<span>.</span></h1>
          <h2 lang="en">Senior Full-Stack Developer</h2>
          {copy.about.map(([before, highlight, after]) => (
            <p key={highlight}>{before} <strong>{highlight}</strong> {after}</p>
          ))}
        </div>
        <Stack />
      </section>

      <section className="work shell" id="work" tabIndex={-1}>
        <header className="section-heading">
          <div>
            <p className="eyebrow">{copy.selectedWork}</p>
            <h2>{copy.workTitle} <em>{copy.workEmphasis}</em></h2>
          </div>
        </header>
        <ProjectsCarousel
          label={copy.nav.work}
          projects={translatedProjects}
          previousLabel={copy.previousProject}
          nextLabel={copy.nextProject}
          announcement={copy.projectAnnouncement}
        >
          {translatedProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              labels={{ contribution: copy.contributionLabel }}
            />
          ))}
        </ProjectsCarousel>
      </section>

      <section className="section capabilities-section" id="capabilities" tabIndex={-1}>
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
              const project = translatedProjects.find(({ slug }) => slug === capabilityProjects[index]);
              return (
                <button
                  key={cap.label}
                  type="button"
                  className="service-card capability-card"
                  aria-label={`${cap.label}: ${project?.title ?? ""}`}
                  onClick={() => openCapabilityProject(capabilityProjects[index])}
                >
                  <Icon aria-hidden="true" size={24} strokeWidth={1.7} />
                  <h3>{cap.label}</h3>
                  <p>{cap.detail}</p>
                  <ArrowUpRight className="capability-card-arrow" aria-hidden="true" size={18} strokeWidth={1.8} />
                </button>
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
