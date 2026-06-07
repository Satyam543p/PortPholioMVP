import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import navLinks from '../data/navLinks';

/**
 * Fixed-top navigation bar with glassmorphism, scroll-aware opacity,
 * and a mobile hamburger drawer.
 * @returns {JSX.Element}
 */
function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /** Close drawer and smooth-scroll to section */
  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-colors duration-300 border-b border-white/10 backdrop-blur-md ${
        scrolled ? 'bg-black/70' : 'bg-white/5'
      }`}
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a
          href="#"
          className="font-display text-2xl font-semibold text-brand-gold tracking-wide"
          aria-label="OBSCURA — home"
        >
          OBSCURA
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-body text-brand-muted hover:text-brand-text transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm font-body font-medium bg-brand-gold text-brand-black px-5 py-2 rounded-full hover:shadow-[0_0_20px_rgba(201,168,76,0.4)] hover:scale-105 transition-all duration-300"
          >
            Book a Shoot
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden text-brand-text"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden fixed inset-0 top-16 bg-brand-black/95 backdrop-blur-lg flex flex-col items-center justify-center gap-8 transition-all duration-300 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={handleLinkClick}
            className="text-2xl font-display text-brand-text hover:text-brand-gold transition-colors duration-200"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={handleLinkClick}
          className="text-lg font-body font-medium bg-brand-gold text-brand-black px-8 py-3 rounded-full hover:shadow-[0_0_20px_rgba(201,168,76,0.4)] transition-all duration-300"
        >
          Book a Shoot
        </a>
      </div>
    </nav>
  );
}

export default NavBar;
