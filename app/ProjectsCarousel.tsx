"use client";

import { Children, createContext, useContext, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Project } from "./i18n";

const Selection = createContext<{ slug: string; select: (slug: string) => void } | null>(null);

// The root layout stays mounted when the visitor switches languages.
export function ProjectSelection({ children }: { children: ReactNode }) {
  const [slug, select] = useState("");
  return <Selection.Provider value={{ slug, select }}>{children}</Selection.Provider>;
}

type Props = {
  children: ReactNode;
  label: string;
  projects: Pick<Project, "slug" | "title">[];
};

export default function ProjectsCarousel({ children, label, projects }: Props) {
  const selection = useContext(Selection);
  if (!selection) throw new Error("ProjectsCarousel requires ProjectSelection");
  const count = projects.length;
  const active = Math.max(0, projects.findIndex(project => project.slug === selection.slug));
  const touch = useRef<{ x: number; y: number } | null>(null);
  const lastWheel = useRef(-Infinity);

  const move = (direction: number) => {
    if (count > 1) selection.select(projects[(active + direction + count) % count].slug);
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
        <div className="projects-carousel-dots" role="group" aria-label={label}>
          {projects.map(({ slug, title }, i) => (
            <button
              key={slug}
              type="button"
              className={i === active ? "projects-carousel-dot active" : "projects-carousel-dot"}
              aria-label={title}
              title={title}
              aria-current={i === active}
              onClick={() => selection.select(slug)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
