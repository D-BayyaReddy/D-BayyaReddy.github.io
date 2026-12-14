"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, CodeXml } from "lucide-react";
import { profile } from "@/lib/profile";

export default function SiteHeader() {
  const current = usePathname();
  const inProjects = current.startsWith("/projects");
  const onAbout = current.startsWith("/about");
  const onContact = current.startsWith("/contact");

  return (
    <header className="site-header">
      <div className="site-shell site-header-inner">
        <Link className="site-brand" href="/" aria-label={`${profile.name}, home`}>
          <span className="site-mark"><CodeXml size={18} aria-hidden="true" /></span>
          <span className="site-brand-name">Bayya<span>.</span></span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link href="/projects/" aria-current={inProjects ? "page" : undefined}>Work</Link>
          <Link href="/about/" aria-current={onAbout ? "page" : undefined}>About</Link>
          <Link className="nav-contact" href="/contact/" aria-current={onContact ? "page" : undefined}>
            Contact <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
