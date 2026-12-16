"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Globe } from "lucide-react";
import type { Locale } from "./i18n";

type Item = { locale: Locale; label: string; href: string };

type Props = {
  items: Item[];
  current: Locale;
  ariaLabel?: string;
};

export default function LanguageSwitcher({ items, current, ariaLabel }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const currentItem = items.find((i) => i.locale === current) ?? items[0];

  useEffect(() => {
    // the menu only renders when open, so prefetch the targets once up front
    items.forEach((item) => router.prefetch(item.href));
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDocMouseDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDocMouseDown);
    return () => document.removeEventListener("mousedown", onDocMouseDown);
  }, [open]);

  return (
    <div className="lang-switcher" ref={ref} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <button
        type="button"
        className="lang-switcher-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel ?? "Select language"}
        onClick={() => setOpen((v) => !v)}
      >
        <Globe size={14} aria-hidden />
        <span className="lang-switcher-current">{currentItem?.label ?? current.toUpperCase()}</span>
        <ChevronDown size={14} aria-hidden className={open ? "lang-switcher-chevron open" : "lang-switcher-chevron"} />
      </button>
      {open && (
        <div className="lang-switcher-menu" role="listbox" aria-label={ariaLabel ?? "Select language"}>
          {items.map((item) => (
            <Link
              key={item.locale}
              role="option"
              aria-selected={item.locale === current}
              className={item.locale === current ? "lang-switcher-option active" : "lang-switcher-option"}
              href={item.href}
              scroll={false}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
