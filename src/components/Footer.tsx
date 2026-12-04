import { BRAND, PLUMBING_SCOPES, type RoutePath } from '../data/brand';

interface FooterProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (e: React.MouseEvent, path: RoutePath, hash?: string) => {
    e.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <footer className="bg-[#17476D] text-[#FAF8F2]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-white/15">
          {/* Brand Lockup with Prominent Original Logo */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-flex items-center gap-5 group w-fit"
            >
              <span className="block w-24 h-24 sm:w-28 sm:h-28 shrink-0 overflow-hidden">
                <img
                  src={BRAND.logoPath}
                  alt="Functional Plumbing Solutions Original Brand Mark"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </span>
              <span>
                <span className="block font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight leading-[0.95] text-white">
                  Functional
                  <br />
                  Plumbing Solutions
                </span>
                <span className="block mt-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#22B8C7]">
                  {BRAND.instagramHandle}
                </span>
              </span>
            </a>

            <p className="text-base text-[#EAF4FA]/85 max-w-md leading-relaxed">
              &ldquo;{BRAND.tagline}&rdquo; Practical plumbing solutions, clean
              mechanical workmanship, and direct communication through our
              verified Instagram channel.
            </p>
          </div>

          {/* Site Navigation */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#22B8C7]">
              Navigation
            </p>
            <nav aria-label="Footer Navigation" className="flex flex-col gap-3 text-sm font-medium">
              <a
                href="/"
                onClick={(e) => handleNav(e, '/')}
                className="text-white/85 hover:text-[#F18B45] transition-colors w-fit"
              >
                Home
              </a>
              <a
                href="/services"
                onClick={(e) => handleNav(e, '/services')}
                className="text-white/85 hover:text-[#F18B45] transition-colors w-fit"
              >
                Plumbing Services
              </a>
              <a
                href="/work"
                onClick={(e) => handleNav(e, '/work')}
                className="text-white/85 hover:text-[#F18B45] transition-colors w-fit"
              >
                Our Work
              </a>
              <a
                href="/about-contact"
                onClick={(e) => handleNav(e, '/about-contact')}
                className="text-white/85 hover:text-[#F18B45] transition-colors w-fit"
              >
                About &amp; Contact
              </a>
            </nav>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#22B8C7]">
              Capabilities
            </p>
            <div className="flex flex-col gap-2.5 text-sm">
              {PLUMBING_SCOPES.map((scope) => (
                <a
                  key={scope.id}
                  href={`/services#${scope.id}`}
                  onClick={(e) => handleNav(e, '/services', scope.id)}
                  className="text-white/80 hover:text-white transition-colors w-fit"
                >
                  <span className="tabular-nums text-[#22B8C7] mr-2 font-semibold">
                    {scope.number}.
                  </span>
                  {scope.title}
                </a>
              ))}
            </div>
          </div>

          {/* Verified Direct Contact */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#22B8C7]">
              Official Channel
            </p>
            <p className="text-sm text-white/80 leading-relaxed">
              Primary contact via Instagram direct message while additional
              office details are finalized.
            </p>
            <div>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-borderless cta-borderless-aqua text-white text-xs"
              >
                Message on Instagram <span className="cta-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EAF4FA]/70">
          <p>
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p className="tabular-nums">
            {BRAND.profileName} · {BRAND.instagramHandle} · {BRAND.stats.posts} Posts
          </p>
        </div>
      </div>
    </footer>
  );
}
