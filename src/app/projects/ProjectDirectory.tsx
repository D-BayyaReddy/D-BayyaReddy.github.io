"use client";

import { Search, X } from "lucide-react";
import { useRef, useState } from "react";
import ProjectCard, { type ProjectCardProject } from "@/components/portfolio/ProjectCard";
import styles from "@/components/portfolio/Projects.module.css";
import type { ProjectCategory } from "@/lib/projects";

const categories = ["Web apps", "Mobile & devices", "Tools & platforms"] satisfies ProjectCategory[];

export default function ProjectDirectory({ projects }: { projects: ProjectCardProject[] }) {
  const [category, setCategory] = useState<ProjectCategory | null>(null);
  const [query, setQuery] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);

  const matchingProjects = projects.filter((project) => {
    const terms = [project.title, project.tagline, project.summary, project.platform, project.category, ...project.stack]
      .join(" ")
      .toLowerCase();

    return (category === null || project.category === category) && words.every((word) => terms.includes(word));
  });

  return (
    <section aria-label="Project catalog" className={styles.directory}>
      <div className={styles.toolbar}>
        <div role="group" aria-label="Filter by project category" className={styles.filters}>
          <button type="button" aria-pressed={category === null} onClick={() => setCategory(null)}>All projects</button>
          {categories.map((item) => (
            <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </div>
        <div role="search" className={styles.searchBox}>
          <Search size={19} aria-hidden="true" />
          <label htmlFor="project-search" className={styles.visuallyHidden}>Search projects</label>
          <input
            ref={searchInput}
            id="project-search"
            type="search"
            placeholder="Search projects or tech"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button
              type="button"
              className={styles.clearSearch}
              aria-label="Clear search"
              onClick={() => {
                setQuery("");
                searchInput.current?.focus();
              }}
            >
              <X size={18} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
      <p className={styles.resultCount} role="status">
        {matchingProjects.length} {matchingProjects.length === 1 ? "project" : "projects"}{category ? ` in ${category}` : ""}
      </p>
      {matchingProjects.length > 0 ? (
        <ul className={styles.grid}>
          {matchingProjects.map((project) => (
            <li key={project.slug}><ProjectCard project={project} headingLevel="h2" /></li>
          ))}
        </ul>
      ) : (
        <div className={styles.empty}>
          <Search size={28} aria-hidden="true" />
          <h2>No projects match</h2>
          <p>Try a different search term or choose another category.</p>
          <button
            type="button"
            className="button button-secondary"
            onClick={() => {
              setCategory(null);
              setQuery("");
              searchInput.current?.focus();
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}
