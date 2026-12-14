import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/portfolio/ContactForm";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Bayya Reddy Danduri about software projects and collaboration.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <main className="site-shell profile-page" id="main-content" tabIndex={-1}>
      <header className="profile-lede">
        <div><p className="eyebrow">Contact</p><h1>Let’s talk<span>.</span></h1></div>
        <p>Share a project you’re building, get in touch about a role, or ask about something you saw in the portfolio.</p>
      </header>
      <div className="contact-layout">
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}><div><span>Email</span>{profile.email}</div><ArrowUpRight aria-hidden="true" size={17} /></a>
          <a href={profile.github}><div><span>GitHub</span>D-BayyaReddy</div><ArrowUpRight aria-hidden="true" size={17} /></a>
          <a href={profile.linkedin}><div><span>LinkedIn</span>Bayya Reddy Danduri</div><ArrowUpRight aria-hidden="true" size={17} /></a>
        </div>
        <ContactForm />
      </div>
    </main>
  );
}
