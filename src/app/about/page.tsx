import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "The engineering background and working interests of Bayya Reddy Danduri.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <main className="site-shell profile-page" id="main-content" tabIndex={-1}>
      <header className="profile-lede">
        <div><p className="eyebrow">About me</p><h1>Bayya Reddy Danduri<span>.</span></h1></div>
        <p>I’m a full-stack developer drawn to projects where the interface and the underlying system have to work together. Much of my recent work explores fitness workflows across web dashboards, mobile apps, TVs and watches.</p>
      </header>
      <section className="profile-block" id="skills">
        <h2>What I work with</h2>
        <ul className="profile-skill-list">
          <li><h3>Web products</h3><p>React, Next.js, JavaScript and TypeScript for application interfaces and static sites.</p></li>
          <li><h3>Mobile &amp; devices</h3><p>Flutter, Dart, Kotlin and Android for mobile, TV and Wear OS experiences.</p></li>
          <li><h3>Backend systems</h3><p>Python, Flask, SQL databases and Supabase for data, service and operations workflows.</p></li>
          <li><h3>Automation</h3><p>Scheduled jobs, messaging workflows, payment integrations and static deployment pipelines.</p></li>
        </ul>
      </section>
      <section className="profile-block" id="experience">
        <h2>Experience</h2>
        <div><article><p className="profile-meta">2024–2025</p><h3>Engineering Intern · APGENCO</h3><p>Supported senior engineers with thermal diagnostics and turbine operations, documented plant automation feedback and telemetry, and contributed to review and reporting work.</p></article></div>
      </section>
      <section className="profile-block" id="education">
        <h2>Education</h2>
        <div>
          <article><p className="profile-meta">Class of 2025</p><h3>Bachelor of Technology</h3><p>Sree Vidyanikethan Engineering College</p></article>
          <article><p className="profile-meta">2019–2021</p><h3>Intermediate Board</h3><p>Sri Chaitanya Jr College</p></article>
          <article><p className="profile-meta">Class of 2019</p><h3>Secondary School Certificate</h3><p>Sri Chaitanya Techno School</p></article>
        </div>
      </section>
      <div className="action-row profile-contact"><Link className="button button-primary" href="/projects/">Browse projects <ArrowRight size={18} aria-hidden="true" /></Link><Link className="button button-secondary" href="/contact/">Contact me</Link></div>
    </main>
  );
}
