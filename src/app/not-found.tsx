import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="site-shell profile-page error-page" id="main-content" tabIndex={-1}>
      <div className="profile-lede"><div><p className="eyebrow">404</p><h1>Page not found<span>.</span></h1></div><p>Find the latest case studies in the project directory.</p></div>
      <Link className="button button-primary" href="/projects/">Browse projects <ArrowRight size={18} aria-hidden="true" /></Link>
    </main>
  );
}
