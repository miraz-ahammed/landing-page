import { Hexagon } from "lucide-react";
import { site, nav } from "@/lib/data";

const socials = [
  { name: "Facebook", href: "https://facebook.com" },
  { name: "LinkedIn", href: "https://linkedin.com" },
  { name: "YouTube", href: "https://youtube.com" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <a href="#home" className="flex items-center gap-2 font-display text-xl font-semibold">
            <Hexagon className="text-brand" fill="currentColor" size={24} />
            {site.name}
          </a>
          <p className="mt-4 max-w-xs text-sm text-muted">
            {site.tagline} Websites, apps and digital marketing for growing businesses.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Quick links</h3>
          <ul className="space-y-2 text-sm text-muted">
            {nav.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-fg">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Follow us</h3>
          <ul className="space-y-2 text-sm text-muted">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-5 text-sm text-muted sm:flex-row">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="/privacy" className="hover:text-fg">Privacy Policy</a>
            <a href="/terms" className="hover:text-fg">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}