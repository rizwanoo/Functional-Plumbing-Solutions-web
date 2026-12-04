import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';
import {
  BRAND,
  EDITORIAL_IMAGERY,
  GALLERY_STUDIES,
  type GalleryItem,
  type RoutePath,
} from '../data/brand';
import { ResilientImage } from '../components/ResilientImage';

gsap.registerPlugin(ScrollTrigger);

interface WorkPageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function WorkPage({ onNavigate }: WorkPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gallery-sequence').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const go = (e: React.MouseEvent, path: RoutePath, hash?: string) => {
    e.preventDefault();
    onNavigate(path, hash);
  };

  const brandPortrait = GALLERY_STUDIES[0];
  const manifold = GALLERY_STUDIES[1];
  const tools = GALLERY_STUDIES[2];
  const copper = GALLERY_STUDIES[3];
  const bath = GALLERY_STUDIES[4];
  const kitchen = GALLERY_STUDIES[5];

  return (
    <div ref={pageRef}>
      {/* Opening Full-Bleed Architectural Frame behind Transparent Navbar */}
      <section className="relative min-h-[62vh] flex items-end overflow-hidden bg-[#17476D]">
        <div className="absolute inset-0">
          <ResilientImage
            src={EDITORIAL_IMAGERY.bathFixture}
            alt="Architectural brushed brass bathroom fixture workmanship"
            className="w-full h-full"
            imgClassName="w-full h-full object-cover object-center"
            loading="eager"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#17476D]/90 via-[#17476D]/48 to-[#17476D]/30"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#22B8C7] mb-4">
            Our Work &amp; Visual Archive · {BRAND.instagramHandle}
          </p>
          <h1 className="font-display font-extrabold text-white uppercase tracking-tight leading-[0.96] text-[clamp(2.5rem,5.2vw,4.5rem)] max-w-4xl mb-6">
            Craftsmanship Studies &amp; Live Instagram Feed
          </h1>
          <p className="text-base sm:text-lg text-[#EAF4FA]/90 max-w-2xl leading-relaxed">
            Explore our authentic brand identity alongside high-resolution
            plumbing craft studies—and jump directly into our {BRAND.stats.posts}{' '}
            published worksite posts on Instagram.
          </p>
        </div>
      </section>

      {/* Honest Archive Transparency Strip (No Boxes / No Fake Projects) */}
      <section className="bg-[#EAF4FA] py-12 hairline-bottom">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#2869B2] mb-2">
              Archive Transparency · Verified Source Policy
            </p>
            <p className="text-sm sm:text-base text-[#17476D] leading-relaxed">
              Instagram restricts automated access to individual feed posts
              behind account authentication, so the {BRAND.stats.posts} live
              job-site posts and reels published on{' '}
              <span className="font-semibold">{BRAND.instagramHandle}</span> are
              best viewed directly on Instagram. Below, we display the
              verified original profile photograph alongside bespoke editorial
              craft studies—without inventing fake client names or fabricated
              project metrics.
            </p>
          </div>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-borderless text-[#17476D] hover:text-[#2869B2] shrink-0"
          >
            View All {BRAND.stats.posts} Posts on Instagram{' '}
            <span className="cta-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* Asymmetric Sequence 1: Authentic Brand Portrait + Hero Craft Bleed */}
      <section className="gallery-sequence bg-[#FAF8F2] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <button
                type="button"
                onClick={() => setLightboxItem(brandPortrait)}
                className="w-full text-left border-0 bg-transparent p-0 cursor-pointer group"
              >
                <div className="bg-[#17476D] p-12 flex items-center justify-center">
                  <img
                    src={brandPortrait.image}
                    alt={brandPortrait.title}
                    referrerPolicy="no-referrer"
                    className="w-40 h-40 object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#2869B2]">
                  {brandPortrait.category}
                </p>
                <h2 className="mt-1 font-display font-bold text-2xl text-[#17476D] uppercase tracking-tight group-hover:text-[#2869B2] transition-colors">
                  {brandPortrait.title}
                </h2>
                <p className="mt-2 text-sm text-[#2E3C49] leading-relaxed">
                  {brandPortrait.caption}
                </p>
              </button>
            </div>

            <div className="lg:col-span-8">
              <button
                type="button"
                onClick={() => setLightboxItem(manifold)}
                className="w-full text-left border-0 bg-transparent p-0 cursor-pointer group"
              >
                <ResilientImage
                  src={manifold.image}
                  alt={manifold.title}
                  className="w-full aspect-[16/9]"
                  imgClassName="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#22B8C7]">
                    {manifold.category}
                  </p>
                  <p className="text-xs text-[#2E3C49]/75">{manifold.sourceNote}</p>
                </div>
                <h2 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#17476D] uppercase tracking-tight group-hover:text-[#2869B2] transition-colors">
                  {manifold.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#2E3C49] leading-relaxed max-w-2xl">
                  {manifold.caption}
                </p>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Sequence 2: Staggered Diptych on White */}
      <section className="gallery-sequence bg-white py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() => setLightboxItem(tools)}
                className="w-full text-left border-0 bg-transparent p-0 cursor-pointer group"
              >
                <ResilientImage
                  src={tools.image}
                  alt={tools.title}
                  className="w-full aspect-[4/3]"
                  imgClassName="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#2869B2]">
                  {tools.category}
                </p>
                <h2 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#17476D] uppercase tracking-tight group-hover:text-[#2869B2] transition-colors">
                  {tools.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#2E3C49] leading-relaxed">
                  {tools.caption}
                </p>
              </button>
            </div>

            <div className="lg:col-span-6 lg:mt-20">
              <button
                type="button"
                onClick={() => setLightboxItem(copper)}
                className="w-full text-left border-0 bg-transparent p-0 cursor-pointer group"
              >
                <ResilientImage
                  src={copper.image}
                  alt={copper.title}
                  className="w-full aspect-[4/3]"
                  imgClassName="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#2869B2]">
                  {copper.category}
                </p>
                <h2 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#17476D] uppercase tracking-tight group-hover:text-[#2869B2] transition-colors">
                  {copper.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#2E3C49] leading-relaxed">
                  {copper.caption}
                </p>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Sequence 3: Architectural Fixtures Wide + Offset */}
      <section className="gallery-sequence bg-[#EAF4FA] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => setLightboxItem(bath)}
                className="w-full text-left border-0 bg-transparent p-0 cursor-pointer group"
              >
                <ResilientImage
                  src={bath.image}
                  alt={bath.title}
                  className="w-full aspect-[16/10]"
                  imgClassName="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#2869B2]">
                  {bath.category}
                </p>
                <h2 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#17476D] uppercase tracking-tight group-hover:text-[#2869B2] transition-colors">
                  {bath.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#2E3C49] leading-relaxed">
                  {bath.caption}
                </p>
              </button>
            </div>

            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => setLightboxItem(kitchen)}
                className="w-full text-left border-0 bg-transparent p-0 cursor-pointer group"
              >
                <ResilientImage
                  src={kitchen.image}
                  alt={kitchen.title}
                  className="w-full aspect-[4/3]"
                  imgClassName="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#2869B2]">
                  {kitchen.category}
                </p>
                <h2 className="mt-1 font-display font-bold text-2xl text-[#17476D] uppercase tracking-tight group-hover:text-[#2869B2] transition-colors">
                  {kitchen.title}
                </h2>
                <p className="mt-2 text-sm text-[#2E3C49] leading-relaxed">
                  {kitchen.caption}
                </p>
              </button>
            </div>
          </div>

          <div className="mt-16 pt-10 hairline-top flex flex-wrap items-center justify-between gap-6">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-borderless text-[#17476D] hover:text-[#2869B2]"
            >
              Browse Real Job-Site Posts on Instagram{' '}
              <span className="cta-arrow" aria-hidden="true">→</span>
            </a>

            <a
              href="/about-contact#enquiry"
              onClick={(e) => go(e, '/about-contact', 'enquiry')}
              className="cta-borderless text-[#2869B2] hover:text-[#17476D]"
            >
              Request a Quote <span className="cta-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Unobstructed Fullscreen Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-[100] bg-[#17476D]/95 backdrop-blur-md flex items-center justify-center p-6 sm:p-12"
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            aria-label="Close lightbox"
            className="fixed top-6 right-6 w-11 h-11 flex items-center justify-center border-0 bg-transparent text-white hover:text-[#22B8C7] cursor-pointer"
          >
            <X className="w-7 h-7" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full flex flex-col items-center text-center"
          >
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              referrerPolicy="no-referrer"
              className="max-h-[72vh] w-auto max-w-full object-contain"
            />
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.12em] text-[#22B8C7]">
              {lightboxItem.category}
            </p>
            <h3 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-white uppercase tracking-tight">
              {lightboxItem.title}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#EAF4FA]/85 max-w-2xl">
              {lightboxItem.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
