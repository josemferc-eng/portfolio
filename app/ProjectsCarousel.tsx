"use client";

import { Children, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Locale } from "./i18n";

const controls = {
  en: { previous: "Previous project", next: "Next project" },
  es: { previous: "Proyecto anterior", next: "Proyecto siguiente" },
  pt: { previous: "Projeto anterior", next: "Próximo projeto" },
};

type Props = {
  locale: Locale;
  children: ReactNode;
  label: string;
  labels: string[];
};

export default function ProjectsCarousel({ children, label, labels, locale }: Props) {
  const count = labels.length;
  const { previous, next } = controls[locale];
  const [active, setActive] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const lastWheel = useRef(-Infinity);

  const move = (direction: number) => {
    if (count > 1) setActive((index) => (index + direction + count) % count);
  };

  return (
    <div className="projects-carousel-wrap">
      <div
        className="projects-carousel"
        role="region"
        aria-label={label}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          event.currentTarget.focus({ preventScroll: true });
          move(event.key === "ArrowLeft" ? -1 : 1);
        }}
        onTouchStart={({ touches }) => {
          touch.current = touches.length === 1
            ? { x: touches[0].clientX, y: touches[0].clientY }
            : null;
        }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={({ changedTouches }) => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const dx = start.x - changedTouches[0].clientX;
          const dy = start.y - changedTouches[0].clientY;
          if (Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.5)) move(Math.sign(dx));
        }}
        onWheel={({ deltaX, deltaY, timeStamp }) => {
          if (Math.abs(deltaX) <= Math.abs(deltaY) || Math.abs(deltaX) < 6) return;
          const elapsed = timeStamp - lastWheel.current;
          lastWheel.current = timeStamp;
          if (elapsed > 250) move(Math.sign(deltaX));
        }}
      >
        {Children.map(children, (child, index) => (
          <div className="project-slide" inert={index !== active}>
            {child}
          </div>
        ))}
      </div>
      {count > 1 && (
        <>
          <button type="button" className="carousel-arrow previous" aria-label={previous}
            title={previous} onClick={() => move(-1)}>
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" className="carousel-arrow next" aria-label={next}
            title={next} onClick={() => move(1)}>
            <ChevronRight aria-hidden="true" />
          </button>
        </>
      )}
      {count > 1 && (
        <div className="projects-carousel-dots" role="group" aria-label={label}>
          {labels.map((title, i) => (
            <button
              key={i}
              type="button"
              className={i === active ? "projects-carousel-dot active" : "projects-carousel-dot"}
              aria-label={title}
              title={title}
              aria-current={i === active}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
