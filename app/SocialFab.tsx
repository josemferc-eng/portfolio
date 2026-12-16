"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, Share2, X } from "lucide-react";
import { GitHubIcon, WhatsAppIcon } from "./SocialIcons";

const items = [
  { label: "GitHub", href: "https://github.com/josemcarbo", icon: GitHubIcon },
  { label: "WhatsApp", href: "https://wa.me/5515981611012", icon: WhatsAppIcon },
  { label: "Email", href: "mailto:josemfer.c@gmail.com", icon: Mail },
];

export default function SocialFab() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocMouseDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="social-fab" ref={ref}>
      <div className="social-fab-menu" id="social-fab-menu" hidden={!open}>
        {items.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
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
      <button
        type="button"
        className="social-fab-toggle"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="social-fab-menu"
        aria-label={open ? "Close social links" : "Open social links"}
      >
        {open ? <X aria-hidden="true" size={22} /> : <Share2 aria-hidden="true" size={22} />}
      </button>
    </div>
  );
}
