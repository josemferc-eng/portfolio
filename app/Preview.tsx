import type { Project } from "./i18n";
import type { ReactNode } from "react";

export default function Preview({ project, children }: { project: Project; children: ReactNode }) {
  const style = project.image ? { backgroundImage: `url(/${project.image})` } : undefined;
  return (
    <div className={"art art-" + project.slug}>
      <div className="art-visual" style={style} aria-hidden={project.image ? true : undefined}>
        {!project.image && <span>{project.title}</span>}
      </div>
      <div className="art-info">{children}</div>
    </div>
  );
}
