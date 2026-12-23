import type { CSSProperties } from "react";
import { projects } from "@/lib/content";

export function LogoSpecimen({ project }: { project: (typeof projects)[number] }) {
  const style = {
    "--specimen-background": project.palette[0].hex,
    "--specimen-ink": project.palette[project.palette.length - 1].hex,
  } as CSSProperties;

  return (
    <div className={`logo-specimen logo-specimen--${project.slug}`} style={style} aria-label={project.title + " logo system"}>
      {project.slug === "form-and-field" && (
        <svg viewBox="0 0 80 80" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M12 66V14h56M27 66V29h41" />
        </svg>
      )}
      {project.slug === "nocturne" && (
        <svg viewBox="0 0 80 80" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M49 10a30 30 0 1 0 20 49A29 29 0 0 1 49 10Z" />
        </svg>
      )}
      {project.slug === "offbeat" ? <strong>OFF<br />BEAT</strong> : <strong>{project.title.toUpperCase()}</strong>}
    </div>
  );
}
