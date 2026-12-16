"use client";

import { Children, createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "./i18n";

const Selection = createContext<{ slug: string; select: (slug: string) => void } | null>(null);

// The root layout stays mounted when the visitor switches languages.
export function ProjectSelection({ children }: { children: ReactNode }) {
  const [slug, select] = useState("");
  return <Selection.Provider value={{ slug, select }}>{children}</Selection.Provider>;
}

export function useProjectSelection() {
  const selection = useContext(Selection);
  if (!selection) throw new Error("useProjectSelection requires ProjectSelection");
  return selection;
}

type Props = {
  children: ReactNode;
  label: string;
  projects: Pick<Project, "slug" | "title">[];
  previousLabel: string;
  nextLabel: string;
  announcement: string;
};

export default function ProjectsCarousel({ children, label, projects, previousLabel, nextLabel, announcement }: Props) {
  const selection = useProjectSelection();
  const count = projects.length;
  const active = Math.max(0, projects.findIndex((project) => project.slug === selection.slug));
  const current = projects[active];
  const touch = useRef<{ x: number; y: number } | null>(null);
  const lastWheel = useRef(-Infinity);
  const indexRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Every control changes the selection through this function.
  const selectIndex = (index: number) => {
    if (count === 0) return;
    selection.select(projects[((index % count) + count) % count].slug);
  };
  const move = (direction: number) => {
    if (count > 1) selectIndex(active + direction);
  };

  // Keep the active name visible without moving the page vertically.
  useEffect(() => {
    const container = indexRef.current;
    const item = current ? itemRefs.current[current.slug] : null;
    if (!container || !item) return;
    const containerRect = container.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    const left = itemRect.left - containerRect.left + container.scrollLeft - (container.clientWidth - itemRect.width) / 2;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    container.scrollTo({ left: Math.max(0, left), behavior: reduce ? "auto" : "smooth" });
  }, [current]);

  const counter = `${String(active + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
  const liveText = current
    ? announcement
        .replace("{title}", current.title)
        .replace("{current}", String(active + 1))
        .replace("{total}", String(count))
    : "";

  return (
    <div className="projects-carousel-wrap">
      <div className="projects-carousel-layout">
        {count > 1 && (
          <button
            type="button"
            className="projects-carousel-arrow previous"
            aria-label={previousLabel}
            title={previousLabel}
            onClick={() => move(-1)}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
        )}
        <div
          className="projects-carousel"
          role="region"
          aria-label={label}
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return;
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
          <button
            type="button"
            className="projects-carousel-arrow next"
            aria-label={nextLabel}
            title={nextLabel}
            onClick={() => move(1)}
          >
            <ChevronRight aria-hidden="true" />
          </button>
        )}
        {count > 1 && (
          <div className="projects-carousel-footer">
            <div className="projects-carousel-index" role="group" aria-label={label} ref={indexRef}>
              {projects.map(({ slug, title }, index) => (
                <button
                  key={slug}
                  type="button"
                  ref={(element) => { itemRefs.current[slug] = element; }}
                  className={index === active ? "projects-carousel-index-item active" : "projects-carousel-index-item"}
                  aria-current={index === active ? "true" : undefined}
                  onClick={() => selectIndex(index)}
                >
                  {title}
                </button>
              ))}
            </div>
            <span className="projects-carousel-counter">{counter}</span>
          </div>
        )}
        <div className="sr-only" aria-live="polite" aria-atomic="true">{liveText}</div>
      </div>
    </div>
  );
}
