"use client";

import { useEffect, useRef, useState } from "react";
import { MessagesSquare, X } from "lucide-react";
import { contactLinks } from "./contact";
import { contactCopy, type Locale } from "./i18n";

export default function SocialFab({ locale }: { locale: Locale }) {
  const text = contactCopy[locale];
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocMouseDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("mousedown", onDocMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="social-fab" ref={ref} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <button
        ref={toggle}
        type="button"
        className="social-fab-toggle"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="social-fab-menu"
        aria-label={open ? text.close : text.open}
        title={open ? text.close : text.open}
      >
        {open ? <X aria-hidden /> : <MessagesSquare aria-hidden />}
      </button>
      <div className="social-fab-menu" id="social-fab-menu" hidden={!open}>
        {contactLinks(text.email).map(({ label, href, icon: Icon }) => (
          <a
            key={href}
            title={label}
            className="social-fab-link"
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer" : undefined}
          >
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
