import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BRAND, PLUMBING_SCOPES, type RoutePath } from '../data/brand';

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [currentPath]);

  const openDropdown = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 140);
  };

  const isSolid = scrolled || mobileOpen;

  const handleLinkClick = (
    e: React.MouseEvent,
    path: RoutePath,
    hash?: string
  ) => {
    e.preventDefault();
    setServicesOpen(false);
    setMobileOpen(false);
    onNavigate(path, hash);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isSolid
          ? 'bg-[#FAF8F2]/96 backdrop-blur-md text-[#17476D] hairline-bottom shadow-[0_6px_28px_rgba(23,71,109,0.06)]'
          : 'bg-gradient-to-b from-[#17476D]/70 via-[#17476D]/35 to-transparent text-white'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-3 md:py-4 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Large Original Brand Logo + Architectural Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-3.5 sm:gap-4 shrink-0 group focus-visible:outline-none"
          aria-label="Functional Plumbing Solutions Home"
        >
          <span
            className={`block shrink-0 overflow-hidden transition-transform duration-300 group-hover:scale-[1.02] ${
              isSolid
                ? 'w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20'
                : 'w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24'
            }`}
          >
            <img
              src={BRAND.logoPath}
              alt="Functional Plumbing Solutions Original Brand Portrait"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="font-display font-extrabold uppercase tracking-tight leading-[0.95] text-base sm:text-xl md:text-[23px] lg:text-[26px] whitespace-nowrap shrink-0">
            Functional
            <br />
            Plumbing Solutions
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 text-[13px] font-semibold tracking-[0.06em] uppercase"
        >
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
              currentPath === '/'
                ? isSolid
                  ? 'text-[#2869B2]'
                  : 'text-[#22B8C7]'
                : isSolid
                  ? 'text-[#17476D] hover:text-[#2869B2]'
                  : 'text-white/95 hover:text-[#22B8C7]'
            }`}
          >
            Home
            {currentPath === '/' && (
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#F18B45]"
              />
            )}
          </a>

          {/* Services Dropdown with seamless hover bridge */}
          <div
            className="relative"
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleCloseDropdown}
          >
            <a
              href="/services"
              onClick={(e) => handleLinkClick(e, '/services')}
              onFocus={openDropdown}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`relative inline-flex items-center gap-1.5 py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                currentPath === '/services'
                  ? isSolid
                    ? 'text-[#2869B2]'
                    : 'text-[#22B8C7]'
                  : isSolid
                    ? 'text-[#17476D] hover:text-[#2869B2]'
                    : 'text-white/95 hover:text-[#22B8C7]'
              }`}
            >
              Plumbing Services
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              {currentPath === '/services' && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#F18B45]"
                />
              )}
            </a>

            {servicesOpen && (
              <div
                onMouseEnter={openDropdown}
                onMouseLeave={scheduleCloseDropdown}
                className="absolute left-0 top-full pt-2 w-[340px] z-50"
              >
                <div className="bg-[#FAF8F2] text-[#17476D] py-4 px-5 shadow-[0_24px_48px_rgba(23,71,109,0.16)] hairline-top hairline-bottom">
                  <div className="flex flex-col divide-y divide-[#17476D]/10">
                    {PLUMBING_SCOPES.map((scope) => (
                      <a
                        key={scope.id}
                        href={`/services#${scope.id}`}
                        onClick={(e) =>
                          handleLinkClick(e, '/services', scope.id)
                        }
                        className="py-3 flex items-baseline justify-between gap-3 group text-left normal-case tracking-normal transition-colors hover:text-[#2869B2]"
                      >
                        <span className="text-[13px] font-semibold leading-snug">
                          <span className="tabular-nums text-[#22B8C7] mr-2 font-bold">
                            {scope.number}.
                          </span>
                          {scope.title}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-xs font-bold text-[#F18B45] opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          →
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href="/work"
            onClick={(e) => handleLinkClick(e, '/work')}
            className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
              currentPath === '/work'
                ? isSolid
                  ? 'text-[#2869B2]'
                  : 'text-[#22B8C7]'
                : isSolid
                  ? 'text-[#17476D] hover:text-[#2869B2]'
                  : 'text-white/95 hover:text-[#22B8C7]'
            }`}
          >
            Our Work
            {currentPath === '/work' && (
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#F18B45]"
              />
            )}
          </a>

          <a
            href="/about-contact"
            onClick={(e) => handleLinkClick(e, '/about-contact')}
            className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
              currentPath === '/about-contact'
                ? isSolid
                  ? 'text-[#2869B2]'
                  : 'text-[#22B8C7]'
                : isSolid
                  ? 'text-[#17476D] hover:text-[#2869B2]'
                  : 'text-white/95 hover:text-[#22B8C7]'
            }`}
          >
            About &amp; Contact
            {currentPath === '/about-contact' && (
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#F18B45]"
              />
            )}
          </a>
        </nav>

        {/* Zone 3: Single Borderless Primary CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href="/about-contact#enquiry"
            onClick={(e) => handleLinkClick(e, '/about-contact', 'enquiry')}
            className={`hidden sm:inline-flex cta-borderless text-xs md:text-[13px] ${
              isSolid
                ? 'text-[#17476D] hover:text-[#2869B2]'
                : 'text-white hover:text-[#22B8C7]'
            }`}
          >
            Request a Quote <span className="cta-arrow" aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 border-0 bg-transparent cursor-pointer ${
              isSolid ? 'text-[#17476D]' : 'text-white'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF8F2] text-[#17476D] px-6 pb-8 pt-4 hairline-top">
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#17476D]/12">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="py-4 font-display font-bold text-xl uppercase tracking-tight flex items-center justify-between"
            >
              <span>Home</span>
              <span aria-hidden="true" className="text-[#F18B45]">→</span>
            </a>

            <div className="py-4">
              <a
                href="/services"
                onClick={(e) => handleLinkClick(e, '/services')}
                className="font-display font-bold text-xl uppercase tracking-tight flex items-center justify-between mb-3"
              >
                <span>Plumbing Services</span>
                <span aria-hidden="true" className="text-[#F18B45]">→</span>
              </a>
              <div className="pl-3 flex flex-col gap-2">
                {PLUMBING_SCOPES.map((scope) => (
                  <a
                    key={scope.id}
                    href={`/services#${scope.id}`}
                    onClick={(e) => handleLinkClick(e, '/services', scope.id)}
                    className="py-1.5 text-sm font-medium text-[#2E3C49] hover:text-[#2869B2]"
                  >
                    <span className="tabular-nums text-[#22B8C7] mr-2 font-bold">
                      {scope.number}.
                    </span>
                    {scope.title}
                  </a>
                ))}
              </div>
            </div>

            <a
              href="/work"
              onClick={(e) => handleLinkClick(e, '/work')}
              className="py-4 font-display font-bold text-xl uppercase tracking-tight flex items-center justify-between"
            >
              <span>Our Work</span>
              <span aria-hidden="true" className="text-[#F18B45]">→</span>
            </a>

            <a
              href="/about-contact"
              onClick={(e) => handleLinkClick(e, '/about-contact')}
              className="py-4 font-display font-bold text-xl uppercase tracking-tight flex items-center justify-between"
            >
              <span>About &amp; Contact</span>
              <span aria-hidden="true" className="text-[#F18B45]">→</span>
            </a>
          </nav>

          <div className="pt-6">
            <a
              href="/about-contact#enquiry"
              onClick={(e) => handleLinkClick(e, '/about-contact', 'enquiry')}
              className="cta-borderless text-[#17476D] text-sm"
            >
              Request a Quote <span className="cta-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
