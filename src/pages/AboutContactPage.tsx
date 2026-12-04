import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { BRAND, EDITORIAL_IMAGERY } from '../data/brand';
import { EnquiryForm } from '../components/EnquiryForm';
import { ResilientImage } from '../components/ResilientImage';

export function AboutContactPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-hero-item', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef}>
      {/* Opening Atmospheric Band behind Transparent Navbar */}
      <section className="relative min-h-[58vh] flex items-end overflow-hidden bg-[#17476D]">
        <div className="absolute inset-0">
          <ResilientImage
            src={EDITORIAL_IMAGERY.kitchenInstall}
            alt="Modern kitchen sink and architectural brass gooseneck faucet"
            className="w-full h-full"
            imgClassName="w-full h-full object-cover object-center"
            loading="eager"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#17476D]/92 via-[#17476D]/55 to-[#17476D]/35"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-16">
          <p className="about-hero-item text-xs font-semibold uppercase tracking-[0.14em] text-[#22B8C7] mb-4">
            About &amp; Direct Contact · {BRAND.instagramHandle}
          </p>
          <h1 className="about-hero-item font-display font-extrabold text-white uppercase tracking-tight leading-[0.96] text-[clamp(2.5rem,5.2vw,4.5rem)] max-w-4xl mb-6">
            Functional Plumbing Solutions
          </h1>
          <p className="about-hero-item text-base sm:text-lg text-[#EAF4FA]/90 max-w-2xl leading-relaxed">
            &ldquo;{BRAND.tagline}&rdquo; Connect directly via our verified
            Instagram profile or send your project specifications below.
          </p>
        </div>
      </section>

      {/* Verified Brand Profile Introduction (Strictly Verified Facts Only) */}
      <section className="bg-[#FAF8F2] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <div className="bg-[#17476D] p-10 sm:p-12 flex flex-col items-start text-white">
                <img
                  src={BRAND.logoPath}
                  alt="Functional Plumbing Solutions Official Instagram Profile Artwork"
                  referrerPolicy="no-referrer"
                  className="w-36 h-36 object-contain mb-7"
                />
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#22B8C7] mb-2">
                  Verified Brand Identity
                </p>
                <h2 className="font-display font-extrabold text-3xl uppercase tracking-tight mb-2">
                  {BRAND.name}
                </h2>
                <p className="text-sm font-medium text-[#EAF4FA]/85 mb-6">
                  Profile: {BRAND.profileName} · {BRAND.instagramHandle}
                </p>

                <div className="w-full pt-5 border-t border-white/15 grid grid-cols-3 gap-4 tabular-nums">
                  <div>
                    <p className="font-display font-extrabold text-2xl text-white">
                      {BRAND.stats.posts}
                    </p>
                    <p className="text-xs text-[#EAF4FA]/75">Posts</p>
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-2xl text-white">
                      {BRAND.stats.followers}
                    </p>
                    <p className="text-xs text-[#EAF4FA]/75">Followers</p>
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-2xl text-white">
                      {BRAND.stats.following}
                    </p>
                    <p className="text-xs text-[#EAF4FA]/75">Following</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2869B2] mb-3">
                Brand Overview
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#17476D] uppercase tracking-tight leading-[1.02] mb-6">
                Straightforward Trade Work Without Inflated Claims
              </h2>
              <p className="text-base sm:text-lg text-[#2E3C49] leading-relaxed mb-6">
                Functional Plumbing Solutions operates under the official
                Instagram handle{' '}
                <span className="font-semibold text-[#17476D]">
                  {BRAND.instagramHandle}
                </span>{' '}
                ({BRAND.profileName}) with a clear, practical ethos:{' '}
                <span className="italic">&ldquo;{BRAND.tagline}&rdquo;</span>
              </p>
              <p className="text-base text-[#2E3C49]/90 leading-relaxed mb-10">
                Because no telephone number, street address, licence number, or
                official email address has been published externally here,
                Instagram Direct Message serves as the primary verified contact
                channel alongside the configurable enquiry desk below.
              </p>

              <div className="py-7 hairline-top hairline-bottom flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#2869B2]">
                    Primary Verified Contact Channel
                  </p>
                  <p className="mt-1 font-display font-bold text-2xl text-[#17476D]">
                    {BRAND.instagramHandle}
                  </p>
                </div>

                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-borderless text-[#17476D] hover:text-[#2869B2]"
                >
                  Message on Instagram <span className="cta-arrow" aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Enquiry Form Section */}
      <section id="enquiry" className="bg-white py-20 md:py-28 scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#22B8C7] mb-3">
                Request a Quote
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#17476D] uppercase tracking-tight leading-[1.02] mb-6">
                Project Enquiry Desk
              </h2>
              <p className="text-base text-[#2E3C49] leading-relaxed mb-8">
                Outline your plumbing project, share your location, and attach
                optional photos of the existing pipework, fixture, or issue.
              </p>

              <div className="pt-6 hairline-top space-y-4 text-sm text-[#2E3C49]/85">
                <p>
                  <strong className="text-[#17476D]">Direct Messaging:</strong>{' '}
                  For immediate coordination, send a direct message to{' '}
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-[#2869B2] hover:text-[#17476D]"
                  >
                    {BRAND.instagramHandle}
                  </a>
                  .
                </p>
                <p>
                  <strong className="text-[#17476D]">SMTP Configuration:</strong>{' '}
                  Email routing activates automatically once a verified
                  destination email and SMTP credentials are configured in the
                  server environment.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
