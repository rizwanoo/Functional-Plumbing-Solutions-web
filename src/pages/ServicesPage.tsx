import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND, EDITORIAL_IMAGERY, PLUMBING_SCOPES, type RoutePath } from '../data/brand';
import { ResilientImage } from '../components/ResilientImage';

gsap.registerPlugin(ScrollTrigger);

interface ServicesPageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.service-band').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const go = (e: React.MouseEvent, path: RoutePath, hash?: string) => {
    e.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <div ref={pageRef}>
      {/* Full-Bleed Architectural Opening Header extending behind Transparent Navbar */}
      <section className="relative min-h-[64vh] flex items-end overflow-hidden bg-[#17476D]">
        <div className="absolute inset-0">
          <ResilientImage
            src={EDITORIAL_IMAGERY.copperLines}
            alt="Precision soldered copper plumbing headers and isolation ball valves"
            className="w-full h-full"
            imgClassName="w-full h-full object-cover object-center"
            loading="eager"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#17476D]/90 via-[#17476D]/50 to-[#17476D]/35"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#22B8C7] mb-4">
            Plumbing Services · {BRAND.name}
          </p>
          <h1 className="font-display font-extrabold text-white uppercase tracking-tight leading-[0.96] text-[clamp(2.5rem,5.2vw,4.5rem)] max-w-4xl mb-6">
            Practical Plumbing Craft Across Supply, Trim &amp; Repair
          </h1>
          <p className="text-base sm:text-lg text-[#EAF4FA]/90 max-w-2xl leading-relaxed">
            Built around our core principle—&ldquo;{BRAND.tagline}&rdquo;—the
            capabilities below reflect standard residential and light-commercial
            plumbing scopes open for project quotation.
          </p>
        </div>
      </section>

      {/* Hairline Index Strip (Clean Text Links, Zero Pills) */}
      <section className="bg-[#FAF8F2] py-10 hairline-bottom">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-semibold text-[#17476D]">
            {PLUMBING_SCOPES.map((scope) => (
              <a
                key={scope.id}
                href={`#${scope.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(scope.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-[#2869B2] transition-colors whitespace-nowrap"
              >
                <span className="tabular-nums text-[#22B8C7] mr-1.5">{scope.number}.</span>
                {scope.title}
              </a>
            ))}
          </div>

          <a
            href="/about-contact#enquiry"
            onClick={(e) => go(e, '/about-contact', 'enquiry')}
            className="cta-borderless text-xs text-[#17476D] hover:text-[#2869B2]"
          >
            Request a Quote <span className="cta-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* Alternating Unique Editorial Layouts for Each Service Scope (Zero Repetitive Card Boxes) */}
      {PLUMBING_SCOPES.map((scope, index) => {
        const isEven = index % 2 === 0;
        const bgClass =
          index === 0
            ? 'bg-white'
            : index === 1
              ? 'bg-[#EAF4FA]'
              : index === 2
                ? 'bg-[#FAF8F2]'
                : index === 3
                  ? 'bg-white'
                  : 'bg-[#EAF4FA]';

        // Layout Variation 3 (index === 2): Full-bleed horizontal feature + two-column prose ledger
        if (index === 2) {
          return (
            <section
              key={scope.id}
              id={scope.id}
              className={`service-band ${bgClass} py-20 md:py-28 scroll-mt-28`}
            >
              <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
                  <div className="lg:col-span-7">
                    <p className="font-display font-extrabold text-4xl sm:text-5xl text-[#F18B45] tabular-nums mb-3">
                      {scope.number}
                    </p>
                    <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#17476D] uppercase tracking-tight leading-tight">
                      {scope.title}
                    </h2>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-base sm:text-lg font-medium text-[#2869B2]">
                      {scope.subtitle}
                    </p>
                  </div>
                </div>

                <ResilientImage
                  src={scope.image}
                  alt={scope.imageAlt}
                  className="w-full aspect-[16/7] mb-12"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 hairline-top">
                  <div className="lg:col-span-6">
                    <p className="text-base sm:text-lg text-[#2E3C49] leading-relaxed">
                      {scope.description}
                    </p>
                  </div>
                  <div className="lg:col-span-6">
                    <ul className="space-y-3 text-sm sm:text-base text-[#17476D] font-medium">
                      {scope.highlights.map((item) => (
                        <li key={item} className="pb-3 hairline-bottom flex items-baseline gap-3">
                          <span aria-hidden="true" className="text-[#22B8C7] font-bold">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-6">
                      <a
                        href="/about-contact#enquiry"
                        onClick={(e) => go(e, '/about-contact', 'enquiry')}
                        className="cta-borderless text-[#17476D] hover:text-[#2869B2]"
                      >
                        Request Service Quote <span className="cta-arrow" aria-hidden="true">→</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        }

        // Split-screen editorial sections with alternating column order & unique proportions
        return (
          <section
            key={scope.id}
            id={scope.id}
            className={`service-band ${bgClass} py-20 md:py-28 scroll-mt-28`}
          >
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <div
                  className={`lg:col-span-6 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <ResilientImage
                    src={scope.image}
                    alt={scope.imageAlt}
                    className={`w-full ${
                      index === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  />
                </div>

                <div
                  className={`lg:col-span-6 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-baseline gap-4 mb-4">
                    <span className="font-display font-extrabold text-3xl sm:text-4xl text-[#22B8C7] tabular-nums">
                      {scope.number}.
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#2869B2]">
                      {scope.subtitle}
                    </span>
                  </div>

                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#17476D] uppercase tracking-tight leading-[1.03] mb-6">
                    {scope.title}
                  </h2>

                  <p className="text-base sm:text-lg text-[#2E3C49] leading-relaxed mb-8">
                    {scope.description}
                  </p>

                  <ul className="space-y-3 mb-9">
                    {scope.highlights.map((item) => (
                      <li
                        key={item}
                        className="py-2.5 hairline-bottom text-sm sm:text-base font-medium text-[#17476D] flex items-baseline gap-3"
                      >
                        <span aria-hidden="true" className="text-[#F18B45] font-bold">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="/about-contact#enquiry"
                    onClick={(e) => go(e, '/about-contact', 'enquiry')}
                    className="cta-borderless text-[#17476D] hover:text-[#2869B2]"
                  >
                    Enquire About {scope.title.split('&')[0].trim()}{' '}
                    <span className="cta-arrow" aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Quotation Band */}
      <section className="bg-[#17476D] text-white py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#22B8C7] mb-3">
              Project Quotation
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-tight">
              Need a Specific Plumbing Solution?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-8 shrink-0">
            <a
              href="/about-contact#enquiry"
              onClick={(e) => go(e, '/about-contact', 'enquiry')}
              className="cta-borderless text-white hover:text-[#F18B45]"
            >
              Request a Quote <span className="cta-arrow" aria-hidden="true">→</span>
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-borderless cta-borderless-aqua text-[#EAF4FA] hover:text-[#22B8C7]"
            >
              Instagram DM <span className="cta-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
