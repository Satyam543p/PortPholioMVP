import navLinks from '../data/navLinks';

/**
 * Inline SVG social icons — Lucide dropped brand icons in v1.x.
 * Using standard brand marks at 20×20 for visual consistency.
 */

/** @returns {JSX.Element} */
function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

/** @returns {JSX.Element} */
function YoutubeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

/** @returns {JSX.Element} */
function TwitterIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

/**
 * Site footer with three-column layout (desktop) — logo/tagline,
 * quick nav links, and social icons — plus a bottom copyright bar.
 * @returns {JSX.Element}
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-surface border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1 — Logo & tagline */}
          <div>
            <a
              href="#"
              className="font-display text-2xl font-semibold text-brand-gold tracking-wide"
              aria-label="OBSCURA — home"
            >
              OBSCURA
            </a>
            <p className="mt-4 text-brand-muted font-body text-sm leading-relaxed max-w-xs">
              Crafting cinematic stories, one frame at a time.
            </p>
          </div>

          {/* Column 2 — Quick nav links */}
          <div>
            <h4 className="text-xs font-body font-medium tracking-[0.2em] uppercase text-brand-muted mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-body text-brand-text hover:text-brand-gold transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Social icons */}
          <div>
            <h4 className="text-xs font-body font-medium tracking-[0.2em] uppercase text-brand-muted mb-6">
              Connect
            </h4>
            <div className="flex gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="text-brand-muted hover:text-brand-gold transition-colors duration-200"
              >
                <InstagramIcon />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="text-brand-muted hover:text-brand-gold transition-colors duration-200"
              >
                <YoutubeIcon />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="text-brand-muted hover:text-brand-gold transition-colors duration-200"
              >
                <TwitterIcon />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs font-body text-brand-muted">
            &copy; {currentYear} OBSCURA. All rights reserved.
          </p>
          <p className="text-xs font-body text-brand-muted/60">
            Built with intention.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
