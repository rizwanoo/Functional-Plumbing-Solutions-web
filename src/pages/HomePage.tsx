import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND, EDITORIAL_IMAGERY, PLUMBING_SCOPES, type RoutePath } from '../data/brand';
import { ResilientImage } from '../components/ResilientImage';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

const PILLARS = [
  {
    num: '01',
    title: 'Practical Engineering',
    copy: 'Every valve, bracket, and supply run is positioned for straightforward servicing, balanced flow, and everyday durability.',
  },
  {
    num: '02',
    title: 'Clean Workmanship',
    copy: 'Square pipe geometry, neat solder joints, and orderly mechanical walls that respect the architecture of your home or space.',
  },
  {
    num: '03',
    title: 'Direct Accountability',
    copy: 'Communicate directly with Functional Plumbing Solutions via @functional_plumbing_solutions or our project enquiry desk.',
  },
  {
    num: '04',
    title: 'Zero Guesswork',
    copy: 'Root-cause diagnostics before tools hit the line—solving persistent pressure, drainage, and fixture issues cleanly.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeScopeIdx, setActiveScopeIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.hero-bg-parallax', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.reveal-band').forEach((band) => {
        gsap.from(band, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: band,
            start: 'top 84%',
            once: true,
          },
        });
      });

      gsap.to('.horizontal-strip-track', {
        xPercent: -16,
        ease: 'none',
        scrollTrigger: {
          trigger: '.horizontal-strip-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const activeScope = PLUMBING_SCOPES[activeScopeIdx] ?? PLUMBING_SCOPES[0];

  const go = (e: React.MouseEvent, path: RoutePath, hash?: string) => {
    e.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <div ref={rootRef}>
      {/* 1. Full-Bleed Cinematic Hero extending cleanly behind Transparent Navbar */}
      <section className="hero-section relative min-h-[92vh] lg:min-h-[96vh] flex items-end overflow-hidden bg-[#17476D]">
        <div className="hero-bg-parallax absolute inset-0 -top-12 -bottom-12">
          <ResilientImage
            src={EDITORIAL_IMAGERY.heroManifold}
            alt="Architectural copper and brass water supply manifold craftsmanship"
            className="w-full h-full"
            imgClassName="w-full h-full object-cover object-center"
            loading="eager"
            fetchPriority="high"
          />
        </div>

        {/* Measured contrast scrim preserving bright right-side photography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#17476D]/88 via-[#17476D]/42 to-[#17476D]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#17476D]/80 via-[#17476D]/30 to-transparent"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-16 md:pb-24">
          <div className="max-w-3xl">
            <p className="hero-stagger text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#22B8C7] mb-5">
              {BRAND.name} · {BRAND.instagramHandle}
            </p>

            <h1 className="hero-stagger font-display font-extrabold text-white uppercase tracking-tight leading-[0.95] text-[clamp(2.6rem,6vw,5.25rem)] mb-7">
              Plumbing Solutions.
              <br />
              That Just Work.
            </h1>

            <p className="hero-stagger text-base sm:text-lg md:text-xl text-[#EAF4FA] leading-relaxed max-w-2xl mb-10 font-normal">
              Practical plumbing solutions, professional workmanship and reliable
              service. Explore Functional Plumbing Solutions and get in touch
              about your next plumbing project.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-8 sm:gap-12">
              <a
                href="/about-contact#enquiry"
                onClick={(e) => go(e, '/about-contact', 'enquiry')}
                className="cta-borderless text-white hover:text-[#F18B45] text-sm sm:text-base"
              >
                Request a Quote <span className="cta-arrow" aria-hidden="true">→</span>
              </a>

              <a
                href="/work"
                onClick={(e) => go(e, '/work')}
                className="cta-borderless cta-borderless-aqua text-[#EAF4FA] hover:text-[#22B8C7] text-sm sm:text-base"
              >
                Explore Our Work <span className="cta-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand Storytelling & Authentic Instagram Profile Split */}
      <section className="reveal-band bg-[#FAF8F2] py-20 md:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 flex flex-col items-start">
              <div className="w-full max-w-[340px] bg-[#17476D] p-10 sm:p-12 flex flex-col items-center text-center">
                <img
                  src={BRAND.logoPath}
                  alt="DiegoSanDiego — Functional Plumbing Solutions Original Profile"
                  referrerPolicy="no-referrer"
                  className="w-36 h-36 object-contain mb-6"
                />
                <p className="font-display font-extrabold text-2xl text-white uppercase tracking-tight">
                  {BRAND.profileName}
                </p>
                <p className="mt-1 text-sm font-medium text-[#22B8C7]">
                  {BRAND.instagramHandle}
                </p>
                <div className="mt-6 pt-5 w-full border-t border-white/15 flex items-center justify-center gap-4 text-xs text-[#EAF4FA]/85 tabular-nums">
                  <span>{BRAND.stats.posts} Posts</span>
                  <span aria-hidden="true">·</span>
                  <span>{BRAND.stats.followers} Followers</span>
                  <span aria-hidden="true">·</span>
                  <span>{BRAND.stats.following} Following</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2869B2] mb-4">
                Authentic Tradesman Identity
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#17476D] uppercase tracking-tight leading-[1.02] mb-7">
                &ldquo;{BRAND.tagline}&rdquo;
              </h2>
              <p className="text-base sm:text-lg text-[#2E3C49] leading-relaxed mb-6 max-w-2xl">
                Functional Plumbing Solutions was built around a clear promise:
                show up prepared, diagnose the system accurately, and execute
                pipework and fixture installations that hold up day after day.
              </p>
              <p className="text-base text-[#2E3C49]/85 leading-relaxed mb-10 max-w-2xl">
                Follow real worksite progress and reach out directly through the
                verified Instagram channel, or submit a structured project
                enquiry with site photographs right here.
              </p>

              <div className="flex flex-wrap items-center gap-10">
                <a
                  href="/about-contact"
                  onClick={(e) => go(e, '/about-contact')}
                  className="cta-borderless text-[#17476D] hover:text-[#2869B2]"
                >
                  About the Brand <span className="cta-arrow" aria-hidden="true">→</span>
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-borderless cta-borderless-aqua text-[#2869B2] hover:text-[#17476D]"
                >
                  Visit @functional_plumbing_solutions{' '}
                  <span className="cta-arrow" aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Plumbing Capabilities — Hairline Editorial Ledger on Soft Ice Blue */}
      <section className="reveal-band bg-[#EAF4FA] py-20 md:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 hairline-bottom">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2869B2] mb-3">
                Core Capabilities
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#17476D] uppercase tracking-tight leading-none">
                Crafted for Flow &amp; Longevity
              </h2>
            </div>

            <a
              href="/services"
              onClick={(e) => go(e, '/services')}
              className="cta-borderless text-[#17476D] hover:text-[#2869B2]"
            >
              Explore All Services <span className="cta-arrow" aria-hidden="true">→</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-10 items-start">
            {/* Interactive Ledger List (Zero Cards, Hairline Dividers Only) */}
            <div className="lg:col-span-7 divide-y divide-[#17476D]/14">
              {PLUMBING_SCOPES.map((scope, idx) => {
                const selected = idx === activeScopeIdx;
                return (
                  <div key={scope.id} className="py-6">
                    <button
                      type="button"
                      onClick={() => setActiveScopeIdx(idx)}
                      onMouseEnter={() => setActiveScopeIdx(idx)}
                      className="w-full text-left border-0 bg-transparent p-0 cursor-pointer group flex items-start justify-between gap-6"
                    >
                      <div className="flex items-baseline gap-5">
                        <span
                          className={`font-display font-extrabold text-2xl sm:text-3xl tabular-nums transition-colors ${
                            selected ? 'text-[#F18B45]' : 'text-[#22B8C7]'
                          }`}
                        >
                          {scope.number}.
                        </span>
                        <div>
                          <h3
                            className={`font-display font-bold text-xl sm:text-2xl uppercase tracking-tight transition-colors ${
                              selected
                                ? 'text-[#2869B2]'
                                : 'text-[#17476D] group-hover:text-[#2869B2]'
                            }`}
                          >
                            {scope.title}
                          </h3>
                          <p className="mt-1.5 text-sm sm:text-base text-[#2E3C49]/85 leading-relaxed max-w-xl">
                            {scope.subtitle}
                          </p>
                        </div>
                      </div>

                      <a
                        href={`/services#${scope.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          go(e, '/services', scope.id);
                        }}
                        aria-label={`View ${scope.title}`}
                        className="text-sm font-bold text-[#17476D] hover:text-[#F18B45] shrink-0 pt-1"
                      >
                        →
                      </a>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Live Editorial Preview Photograph */}
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <ResilientImage
                src={activeScope.image}
                alt={activeScope.imageAlt}
                className="w-full aspect-[4/3]"
                imgClassName="w-full h-full object-cover transition-transform duration-700"
              />
              <div className="pt-5 flex items-baseline justify-between gap-4">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#2869B2] tabular-nums">
                  {activeScope.number} · Craft Study
                </p>
                <a
                  href={`/services#${activeScope.id}`}
                  onClick={(e) => go(e, '/services', activeScope.id)}
                  className="cta-borderless text-xs text-[#17476D] hover:text-[#2869B2]"
                >
                  View Scope <span className="cta-arrow" aria-hidden="true">→</span>
                </a>
              </div>
              <p className="mt-2 text-sm text-[#2E3C49] leading-relaxed">
                {activeScope.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Horizontal Craftsmanship Photography Sequence */}
      <section className="horizontal-strip-section bg-white py-20 md:py-28 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#22B8C7] mb-3">
              Materials, Tools &amp; Finish
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#17476D] uppercase tracking-tight">
              Precision in Every Connection
            </h2>
          </div>

          <a
            href="/work"
            onClick={(e) => go(e, '/work')}
            className="cta-borderless text-[#17476D] hover:text-[#2869B2]"
          >
            View Our Gallery <span className="cta-arrow" aria-hidden="true">→</span>
          </a>
        </div>

        <div className="horizontal-strip-track flex gap-6 sm:gap-8 px-5 sm:px-8 lg:px-12 w-max">
          <div className="w-[78vw] sm:w-[46vw] lg:w-[34vw] shrink-0">
            <ResilientImage
              src={EDITORIAL_IMAGERY.wrenchCraft}
              alt="Red pipe wrench with machined brass valves and copper fittings"
              className="w-full aspect-[4/3]"
            />
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#17476D]">
              Heavy-Duty Wrench &amp; Valve Discipline
            </p>
          </div>

          <div className="w-[78vw] sm:w-[46vw] lg:w-[34vw] shrink-0">
            <ResilientImage
              src={EDITORIAL_IMAGERY.copperLines}
              alt="Soldered copper hot and cold supply lines with brass shutoffs"
              className="w-full aspect-[4/3]"
            />
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#17476D]">
              Parallel Copper Headers &amp; Isolation
            </p>
          </div>

          <div className="w-[78vw] sm:w-[46vw] lg:w-[34vw] shrink-0">
            <ResilientImage
              src={EDITORIAL_IMAGERY.bathFixture}
              alt="Brushed brass architectural wall-mounted bath fixtures"
              className="w-full aspect-[4/3]"
            />
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#17476D]">
              Architectural Bath Rough-In &amp; Trim
            </p>
          </div>

          <div className="w-[78vw] sm:w-[46vw] lg:w-[34vw] shrink-0">
            <ResilientImage
              src={EDITORIAL_IMAGERY.kitchenInstall}
              alt="Modern kitchen sink and brushed brass gooseneck faucet"
              className="w-full aspect-[4/3]"
            />
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#17476D]">
              Kitchen Fixture &amp; Apron Sink Alignment
            </p>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Functional Plumbing Solutions — Asymmetric Editorial Spread */}
      <section className="reveal-band bg-[#FAF8F2] py-20 md:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2869B2] mb-4">
                The Standard
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#17476D] uppercase tracking-tight leading-[1.02] mb-6">
                Why Choose Functional Plumbing Solutions
              </h2>
              <p className="text-base text-[#2E3C49] leading-relaxed mb-8">
                Good plumbing stays quiet, dry, and effortless behind the walls
                and beneath every counter. Our focus stays strictly on practical
                execution that respects your property.
              </p>
              <a
                href="/about-contact#enquiry"
                onClick={(e) => go(e, '/about-contact', 'enquiry')}
                className="cta-borderless text-[#17476D] hover:text-[#2869B2]"
              >
                Start a Project Enquiry <span className="cta-arrow" aria-hidden="true">→</span>
              </a>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
              {PILLARS.map((pillar) => (
                <div key={pillar.num} className="pt-6 hairline-top">
                  <p className="font-display font-extrabold text-3xl text-[#22B8C7] tabular-nums mb-3">
                    {pillar.num}
                  </p>
                  <h3 className="font-display font-bold text-xl uppercase tracking-tight text-[#17476D] mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#2E3C49]/90 leading-relaxed">
                    {pillar.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Full-Width Quotation & Direct Instagram CTA Band */}
      <section className="reveal-band bg-[#2869B2] text-white py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#22B8C7] mb-4">
              Next Steps
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.98]">
              Planning a Repair, Upgrade, or New Installation?
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#EAF4FA]/90 leading-relaxed">
              Share your project scope and optional photographs through our
              enquiry form, or message {BRAND.instagramHandle} directly on
              Instagram.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-8 shrink-0">
            <a
              href="/about-contact#enquiry"
              onClick={(e) => go(e, '/about-contact', 'enquiry')}
              className="cta-borderless text-white hover:text-[#F18B45] text-sm sm:text-base"
            >
              Request a Quote <span className="cta-arrow" aria-hidden="true">→</span>
            </a>

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-borderless cta-borderless-aqua text-[#EAF4FA] hover:text-[#22B8C7] text-sm sm:text-base"
            >
              Message on Instagram <span className="cta-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
