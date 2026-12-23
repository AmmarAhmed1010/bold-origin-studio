import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation, studio } from "@/lib/content";
import { Wordmark } from "./ui";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="frame">
        <div className="footer-main">
          <div>
            <Wordmark />
            <p>{studio.tagline}</p>
          </div>
          <nav aria-label="Footer navigation">
            {navigation.map(({ label, url }) => <Link key={url} href={url}>{label}</Link>)}
          </nav>
          <div className="footer-contact">
            <a href={`mailto:${studio.email}`}>{studio.email}<ArrowUpRight size={16} aria-hidden="true" /></a>
            {studio.social.map(({ label, url }) => <a key={url} href={url}>{label}<ArrowUpRight size={16} aria-hidden="true" /></a>)}
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {studio.name}</span><a href="#top">Back to top ↑</a></div>
      </div>
    </footer>
  );
}
