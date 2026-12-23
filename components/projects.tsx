"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, projects } from "@/lib/content";

export function ProjectGrid({ filterable = false }: { filterable?: boolean }) {
  const [filter, setFilter] = useState<(typeof categories)[number] | "All work">("All work");
  const visible = filter === "All work" ? projects : projects.filter((project) => project.categories.includes(filter));

  return (
    <>
      {filterable && (
        <div className="project-filters" role="group" aria-label="Filter work by category">
          {(["All work", ...categories] as const).map((category) => (
            <button key={category} type="button" onClick={() => setFilter(category)} aria-pressed={filter === category}>
              {category}
            </button>
          ))}
          <span className="sr-only" role="status">{visible.length} {visible.length === 1 ? "project" : "projects"} shown</span>
        </div>
      )}
      <div className="project-grid">
        {visible.map((project, index) => (
          <article key={project.slug} className={index === 0 ? "project project--wide" : "project"}>
            <Link className="project-link" href={`/work/${project.slug}`}>
              <div className="project-image">
                <Image src={project.hero.src} alt={project.hero.alt} fill sizes={index === 0 ? "(max-width: 720px) 92vw, 90vw" : "(max-width: 720px) 92vw, 44vw"} />
                <span className="project-badge">{project.status}</span>
              </div>
              <div className="project-meta">
                <div>
                  <p>{project.categories.slice(0, 2).join(" / ")} <span>· {project.year}</span></p>
                  <h3>{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>
                </div>
                <span className="project-arrow"><span className="sr-only">View project</span><ArrowUpRight size={25} aria-hidden="true" /></span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
