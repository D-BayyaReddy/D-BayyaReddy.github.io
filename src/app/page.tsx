import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Database, Layers3, Smartphone } from "lucide-react";
import HeroArt from "@/components/portfolio/HeroArt";
import ProjectCard from "@/components/portfolio/ProjectCard";
import { projects } from "@/lib/projects";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: `${profile.name} | Software Engineer`,
    description: "A collection of software engineering projects across web, mobile, TV and wearables.",
    images: [{ url: "/images/projects/developer-portfolio.webp", alt: "Lime wireframe surface over a graphite grid" }],
  },
};

const disciplines = [
  { icon: Layers3, title: "Product engineering", description: "Responsive interfaces and the systems that make everyday tasks easier." },
  { icon: Smartphone, title: "Multi-device experiences", description: "Workout flows designed around the constraints of a phone, a TV remote or a watch." },
  { icon: Database, title: "Backend & automation", description: "Data models, payments, scheduling and workflows with clear operational states." },
];

export default function Home() {
  const featured = projects.filter((project) => project.featured);

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="site-shell hero" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <p className="eyebrow hero-name"><span className="hero-name-line" />{profile.name}</p>
          <h1 id="hero-heading">I build software<br className="hero-break" /> that <em>moves.</em></h1>
          <p className="hero-intro">Full-stack developer building practical tools and connected experiences for the web, phones, TVs and wearables.</p>
          <div className="action-row">
            <Link className="button button-primary" href="/projects/">Explore projects <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <a className="button button-secondary" href={profile.github}>GitHub <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <HeroArt />
        <div className="hero-bottom">
          <a className="scroll-link" href="#projects"><ArrowDown size={15} aria-hidden="true" /> Selected work</a>
          <p>Web <span /> Mobile <span /> Android TV <span /> Wear OS</p>
        </div>
      </section>

      <section className="home-work" id="projects" aria-labelledby="work-heading">
        <div className="site-shell">
          <div className="section-heading">
            <div>
              <h2 id="work-heading">Selected work<span>.</span></h2>
              <p>How the projects work, what I built, and the decisions behind them.</p>
            </div>
            <Link className="button button-secondary" href="/projects/">All {projects.length} projects <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="home-project-grid">
            {featured.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </div>
      </section>

      <section className="site-shell home-about" id="about" aria-labelledby="about-heading">
        <div>
          <p className="eyebrow">About me</p>
          <h2 id="about-heading">The interface is<br /> half the work<span>.</span></h2>
          <p>I like working end to end. The projects here span the screen someone touches, the service behind it, and the small details that keep the whole flow working.</p>
          <Link className="text-link" href="/about/">More about me <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <ul className="discipline-list">
          {disciplines.map(({ icon: Icon, title, description }) => (
            <li key={title}>
              <span className="discipline-icon"><Icon size={21} aria-hidden="true" /></span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="site-shell" id="contact" aria-labelledby="contact-heading">
        <div className="contact-banner">
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2 id="contact-heading">Have something in mind?</h2>
            <p>Tell me what you’re building or ask me about a project here.</p>
          </div>
          <Link className="button button-primary" href="/contact/">Let’s talk <ArrowUpRight size={19} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
