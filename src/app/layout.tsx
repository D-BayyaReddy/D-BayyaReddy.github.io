import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import SiteHeader from "@/components/portfolio/SiteHeader";
import SiteFooter from "@/components/portfolio/SiteFooter";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  applicationName: `${profile.name} Portfolio`,
  title: {
    default: `${profile.name} | Software Engineer`,
    template: `%s · ${profile.name}`,
  },
  description: "Software engineering case studies by Bayya Reddy Danduri, covering web platforms, fitness apps, Android TV, Wear OS and workflow automation.",
  authors: [{ name: profile.name, url: profile.site }],
  openGraph: { type: "website", siteName: profile.name, locale: "en_US" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
