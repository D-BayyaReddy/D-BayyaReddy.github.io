import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, type Project } from "@/lib/projects";
import { walkthroughs } from "@/lib/walkthroughs";
import { ProjectVisual } from "@/components/portfolio/ProjectCard";
import ProjectWalkthrough from "@/components/portfolio/ProjectWalkthrough";
import styles from "@/components/portfolio/Projects.module.css";

type ProjectPageProps = { params: Promise<{ slug: string }> };

const contents = [
  { id: "overview", label: "Overview" },
  { id: "features", label: "What it does" },
  { id: "architecture", label: "How it works" },
  { id: "decisions", label: "Engineering decisions" },
];

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) notFound();

  const url = `/projects/${project.slug}/`;
  const images = project.cover ? [{ url: `/images/projects/${project.cover}.webp`, alt: project.coverAlt ?? "" }] : undefined;

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: `${project.title} | Bayya Reddy Danduri`,
      description: project.summary,
      url,
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: `${project.title} | Bayya Reddy Danduri`,
      description: project.summary,
      images,
    },
  };
}

function ProjectNotes({ notes }: { notes: Project["features"] }) {
  return (
    <ul className={styles.notes}>
      {notes.map(({ title, description }) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{description}</p>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projects.findIndex((entry) => entry.slug === slug);
  const project = projects[index];

  if (!project) notFound();

  const demo = walkthroughs[project.slug];
  const next = projects[(index + 1) % projects.length];
  const previous = projects[(index + projects.length - 1) % projects.length];

  return (
    <main id="main-content" className={styles.page} data-color={project.color}>
      <article className="site-shell">
        <header className={styles.caseIntro}>
          <Link href="/projects/" className={styles.backLink}>
            <ArrowLeft size={17} aria-hidden="true" /> All projects
          </Link>
          <p className={`eyebrow ${styles.caseEyebrow}`}>{project.category}</p>
          <h1>{project.title}<span>.</span></h1>
          <p className={styles.caseTagline}>{project.tagline}</p>
          <p className={styles.introText}>{project.summary}</p>
          {project.links.length > 0 && (
            <div className={styles.caseLinks}>
              {project.links.map(({ label, href }, linkIndex) => {
                const ProjectLink = href.startsWith("/") && href.endsWith("/") ? Link : "a";
                return (
                  <ProjectLink key={href} href={href} className={`button ${linkIndex === 0 ? "button-primary" : "button-secondary"}`}>
                    {label} <ArrowUpRight size={18} aria-hidden="true" />
                  </ProjectLink>
                );
              })}
            </div>
          )}
        </header>

        <figure className={styles.caseVisual}>
          <ProjectVisual project={project} detail priority />
          {project.coverAlt?.startsWith("Illustration") && <figcaption>Project illustration</figcaption>}
        </figure>

        <div className={styles.caseGrid}>
          <aside className={styles.caseAside} aria-label="Project facts and contents">
            <div className={styles.facts}>
              <h2>Project facts</h2>
              <dl>
                <div><dt>Platform</dt><dd>{project.platform}</dd></div>
                <div><dt>Status</dt><dd>{project.status}</dd></div>
                {project.year && <div><dt>Timeline</dt><dd>{project.year}</dd></div>}
              </dl>
              <h3>Stack</h3>
              <ul className={styles.chips} aria-label="Technologies">
                {project.stack.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            </div>
            <nav className={styles.contents} aria-label="On this page">
              <h2>On this page</h2>
              <ul>
                {contents.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
                {demo && <li><a href="#walkthrough">Demo walkthrough</a></li>}
                {!demo && project.gallery?.length ? <li><a href="#gallery">Screens</a></li> : null}
              </ul>
            </nav>
          </aside>

          <div className={styles.caseBody}>
            <section id="overview" aria-labelledby="overview-title">
              <h2 id="overview-title">Overview</h2>
              <div className={styles.overview}>
                <div><h3>Problem</h3><p>{project.problem}</p></div>
                <div><h3>Approach</h3><p>{project.approach}</p></div>
              </div>
              <div className={styles.scope}>
                <h3>Scope of the build</h3>
                <p>{project.scope}</p>
              </div>
            </section>

            {demo && <ProjectWalkthrough demo={demo} />}

            <section id="features" aria-labelledby="features-title">
              <h2 id="features-title">What it does</h2>
              <ProjectNotes notes={project.features} />
            </section>

            <section id="architecture" aria-labelledby="architecture-title">
              <h2 id="architecture-title">How it works</h2>
              <ul className={styles.architecture}>
                {project.architecture.map(({ title, description }) => (
                  <li key={title}>
                    <span className={styles.architectureNode} aria-hidden="true" />
                    <div><h3>{title}</h3><p>{description}</p></div>
                  </li>
                ))}
              </ul>
            </section>

            <section id="decisions" aria-labelledby="decisions-title">
              <h2 id="decisions-title">Engineering decisions</h2>
              <ProjectNotes notes={project.decisions} />
            </section>

            {!demo && project.gallery?.length ? (
              <section id="gallery" aria-labelledby="gallery-title">
                <h2 id="gallery-title">Screens from the build</h2>
                <div className={styles.gallery}>
                  {project.gallery.map(({ src, alt, caption, width, height }) => (
                    <figure key={src}>
                      <Image src={src} alt={alt} width={width} height={height} />
                      <figcaption>{caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </div>

        {projects.length > 1 && (
          <nav className={styles.caseNavigation} aria-label="More case studies">
            <Link href={`/projects/${previous.slug}/`} prefetch={false}>
              <ArrowLeft size={24} aria-hidden="true" />
              <span><small>Previous project</small><strong>{previous.title}</strong></span>
            </Link>
            <Link href={`/projects/${next.slug}/`} prefetch={false}>
              <span><small>Next project</small><strong>{next.title}</strong></span>
              <ArrowRight size={24} aria-hidden="true" />
            </Link>
          </nav>
        )}
      </article>
    </main>
  );
}
