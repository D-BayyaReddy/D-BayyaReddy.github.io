import { ArrowUpRight, CodeXml } from "lucide-react";
import Link from "next/link";
import { profile } from "@/lib/profile";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-shell site-footer-inner">
        <Link className="site-brand" href="/" aria-label={`${profile.name}, home`}>
          <span className="site-mark"><CodeXml size={17} aria-hidden="true" /></span>
          <span>{profile.name}</span>
        </Link>
        <nav aria-label="Social links">
          <a href={profile.github}>GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
          <a href={profile.linkedin}>LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>
          <Link href="/contact/">Contact <ArrowUpRight size={13} aria-hidden="true" /></Link>
        </nav>
        <span className="site-copyright">© {new Date().getFullYear()} Bayya Reddy Danduri</span>
      </div>
    </footer>
  );
}
