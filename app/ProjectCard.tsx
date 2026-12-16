"use client";

import { ExternalLink } from "lucide-react";
import Preview from "./Preview";
import type { Project } from "./i18n";

const companyLinkedIn: Record<string, string> = {
  "DSpot Team": "https://www.linkedin.com/company/dspotteam/",
  DClick: "https://www.linkedin.com/company/dclicksoluciones/",
};

function LinkIcon({ label }: { label: string }) {
  const l = label.toLowerCase();
  if (l.includes("app store")) {
    return (
      <svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
    );
  }
  if (l.includes("google play")) {
    return (
      <svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M3.18 23.76c.3.17.64.24.98.2l12.3-7.1-2.77-2.77L3.18 23.76zm17.65-10.18l-2.54-1.47-2.9 2.9 2.9 2.9 2.56-1.48c.73-.42 1.18-1.2 1.18-2.05s-.45-1.38-1.2-1.8zM3.18.24l10.51 10.51 2.77-2.77L4.16.04c-.34-.04-.68.03-.98.2zm11.76 11.76L4.08.72A2.4 2.4 0 0 0 3.5 1.5v21c0 .3.07.59.22.85l10.22-10.35z" />
      </svg>
    );
  }
  if (l.includes("linkedin")) {
    return (
      <svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zm1.78 13.02H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z" />
      </svg>
    );
  }
  return <ExternalLink size={18} aria-hidden />;
}

export default function ProjectCard({ project, labels }: { project: Project; labels: { contribution: string; outcome: string } }) {
  const companyUrl = companyLinkedIn[project.team];
  return (
    <article className="project-card project-card-inline">
      <Preview project={project}>
        <div className="project-meta">
          <span>{companyUrl ? <a className="project-team-link" href={companyUrl} target="_blank" rel="noreferrer">{project.team}</a> : project.team}</span>
          <span className="project-meta-sep" aria-hidden="true">·</span>
          <span>{project.eyebrow}</span>
          <span className="project-meta-sep" aria-hidden="true">·</span>
          <span className="project-meta-date">{project.period}</span>
        </div>
        <div className="project-body">
          <div className="project-heading">
            <h3 className="project-title-row">
              <span>{project.title}</span>
              {project.links.length > 0 && (
                <span className="project-title-links">
                  {project.links.map((link) => {
                    const name = link.label.toLowerCase() === project.title.toLowerCase() ? project.title : `${project.title}: ${link.label}`;
                    return (
                      <a key={link.url} className="project-title-link" href={link.url} target="_blank" rel="noreferrer" aria-label={name} title={name}>
                        <LinkIcon label={link.label} />
                      </a>
                    );
                  })}
                </span>
              )}
            </h3>
            <p className="project-summary">{project.summary}</p>
          </div>
          <div className="project-contributions">
            <h4>{labels.contribution}</h4>
            <ul>
              {project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
            </ul>
          </div>
          {project.outcome && (
            <div className="project-outcome">
              <h4>{labels.outcome}</h4>
              <p>{project.outcome}</p>
            </div>
          )}
          <div className="project-card-tags">{project.tags.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
      </Preview>
    </article>
  );
}
