import { ArrowUpRight, Blocks, Globe, Smartphone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project, ProjectCategory } from "@/lib/projects";
import styles from "./Projects.module.css";

export type ProjectCardProject = Pick<
  Project,
  "slug" | "title" | "tagline" | "summary" | "category" | "platform" | "color" | "cover" | "coverAlt" | "stack"
>;

type VisualProject = Pick<Project, "title" | "category" | "color" | "cover" | "coverAlt">;

const categoryIcons = {
  "Web apps": Globe,
  "Mobile & devices": Smartphone,
  "Tools & platforms": Blocks,
} satisfies Record<ProjectCategory, typeof Globe>;

export function ProjectVisual({
  project,
  priority = false,
  detail = false,
}: {
  project: VisualProject;
  priority?: boolean;
  detail?: boolean;
}) {
  const Icon = categoryIcons[project.category];

  return (
    <div
      className={`${styles.visual} ${detail ? styles.visualDetail : ""}`}
      data-color={project.color}
    >
      {project.cover ? (
        <Image
          src={`/images/projects/${project.cover}.webp`}
          alt={detail ? project.coverAlt ?? "" : ""}
          fill
          sizes={detail ? "(max-width: 1280px) 100vw, 1240px" : "(max-width: 700px) 100vw, (max-width: 1280px) 50vw, 610px"}
          fetchPriority={priority ? "high" : undefined}
          loading={priority ? "eager" : "lazy"}
          className={styles.cover}
        />
      ) : (
        <div className={styles.generatedArt} aria-hidden="true">
          <span className={styles.artOrbit} />
          <span className={styles.artTile}>
            <Icon size={56} strokeWidth={1.15} />
          </span>
          <span className={styles.artCross} />
        </div>
      )}
    </div>
  );
}

export default function ProjectCard({
  project,
  priority,
  headingLevel = "h3",
}: {
  project: ProjectCardProject;
  priority?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;

  return (
    <Link
      href={`/projects/${project.slug}/`}
      prefetch={false}
      className={styles.card}
      data-color={project.color}
      aria-label={`View ${project.title} case study`}
    >
      <ProjectVisual project={project} priority={priority} />
      <div className={styles.cardBody}>
        <div className={styles.cardCategory}>
          <span />
          {project.category}
        </div>
        <div className={styles.cardTitleRow}>
          <Heading>{project.title}</Heading>
          <span className={styles.cardArrow}><ArrowUpRight size={21} aria-hidden="true" /></span>
        </div>
        <p>{project.tagline}</p>
        <ul className={styles.chips} aria-label="Technologies">
          {project.stack.slice(0, 3).map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </div>
    </Link>
  );
}
