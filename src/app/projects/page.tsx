import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import styles from "@/components/portfolio/Projects.module.css";
import ProjectDirectory from "./ProjectDirectory";

const description = "Browse software projects by Bayya Reddy Danduri, from operational web apps and developer tools to fitness experiences for phones, TVs, and watches.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects/" },
  openGraph: { title: "Projects | Bayya Reddy Danduri", description, url: "/projects/" },
};

export default function ProjectsPage() {
  const cards = projects.map(({ slug, title, tagline, summary, category, platform, color, cover, coverAlt, stack }) => ({
    slug, title, tagline, summary, category, platform, color, cover, coverAlt, stack,
  }));

  return (
    <main id="main-content" className={styles.page}>
      <div className="site-shell">
        <header className={styles.indexIntro}>
          <p className="eyebrow">Project archive</p>
          <h1>All projects<span>.</span></h1>
          <p className={styles.introText}>
            Explore my work across web apps, mobile devices, and the tools that connect them.
            Each case study explains what I built and how it works.
          </p>
        </header>
        <ProjectDirectory projects={cards} />
      </div>
    </main>
  );
}
