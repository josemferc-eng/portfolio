"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { languages, menuCopy, type Locale } from "./i18n";

type Props = {
  current: Locale;
  commercial: boolean;
  section: "about" | "work" | "capabilities" | "services" | "connect";
};

function destination(section: Props["section"]) {
  const hash = window.location.hash;
  if (section === "about") return hash === "#top" || hash === "#about" ? hash : "";
  if (section === "services" && hash === "#contact") return hash;
  return `#${section}`;
}

export default function LanguageSwitcher({ current, section, commercial }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const label = menuCopy[current].language;
  const code = current.toUpperCase();
  const path = commercial && section === "services" ? "/services" : "";
  const hash = open && !path ? destination(section) : "";

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      trigger.current?.focus({ preventScroll: true });
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const direction = event.key === "ArrowDown" ? 1 : -1;
    setOpen(true);
    requestAnimationFrame(() => {
      const links = Array.from(ref.current?.querySelectorAll("a") ?? []);
      if (!links.length) return;
      const index = links.findIndex(link => link === document.activeElement);
      const next = index < 0 ? (direction > 0 ? 0 : links.length - 1)
        : (index + direction + links.length) % links.length;
      links[next].focus();
    });
  }

  return (
    <div className="lang-switcher" ref={ref} onKeyDown={onKeyDown} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <button
        ref={trigger}
        type="button"
        className="lang-switcher-trigger"
        aria-controls={open ? "language-options" : undefined}
        aria-expanded={open}
        aria-label={`${label} · ${code}`}
        onClick={() => setOpen(value => !value)}
      >
        <Globe size={14} aria-hidden />
        <span className="lang-switcher-current">{code}</span>
        <ChevronDown size={14} aria-hidden className={open ? "lang-switcher-chevron open" : "lang-switcher-chevron"} />
      </button>
      {open && (
        <div id="language-options" className="lang-switcher-menu" role="group" aria-label={label}>
          {languages.map(({ locale, name, lang }) => (
            <Link
              key={locale}
              lang={lang}
              hrefLang={lang}
              aria-current={locale === current ? "true" : undefined}
              className="lang-switcher-option"
              href={`/${locale}${path}${hash}`}
              onClick={event => {
                if (locale === current) event.preventDefault();
                setOpen(false);
                trigger.current?.focus({ preventScroll: true });
              }}
            >
              <span aria-hidden="true">{locale.toUpperCase()}</span>
              {name}
              {locale === current && <Check size={16} aria-hidden />}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
