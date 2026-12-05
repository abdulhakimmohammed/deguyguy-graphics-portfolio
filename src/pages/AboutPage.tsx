import { ArrowRight } from 'lucide-react';
import { aboutContent } from '../data/about';
import { PageId, siteConfig } from '../data/siteConfig';
import { BrandLogo } from '../components/BrandLogo';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-white">
      {/* Editorial Header */}
      <section className="border-b border-[#111827]/10 bg-[#F3F4F6]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#6D28D9]">About the Studio</p>
          <h1 className="mt-2 max-w-3xl text-balance font-display text-3xl font-bold leading-tight tracking-tight text-[#111827] sm:text-5xl">
            {aboutContent.heading}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#111827]/75 sm:text-lg">
            {aboutContent.intro}
          </p>
        </div>
      </section>

      {/* Studio Story & Owner Profile */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#111827] p-8 text-white">
              <BrandLogo variant="dark" layout="stacked" />
              <div className="mt-6 border-t border-white/15 pt-6">
                <p className="text-xs font-semibold tracking-wider text-[#A78BFA]">
                  Studio Ownership
                </p>
                <p className="mt-1.5 font-display text-xl font-bold text-white">
                  {siteConfig.ownerName}
                </p>
                <p className="mt-1 text-sm text-white/70">
                  Founder & Graphic Designer · {siteConfig.businessName}
                </p>
              </div>
              <div className="mt-6 border-t border-white/15 pt-6">
                <p className="text-xs font-semibold tracking-wider text-[#A78BFA]">
                  Studio Standard
                </p>
                <p className="mt-1.5 text-sm font-medium text-white">{siteConfig.slogan}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#111827] sm:text-3xl">
              {aboutContent.philosophyTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#111827]/75">
              {aboutContent.story}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#111827]/75">
              {aboutContent.philosophy}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-[#111827]/10 bg-[#F3F4F6] py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-[#111827]/10 bg-white p-8">
            <p className="text-xs font-semibold tracking-wider text-[#6D28D9]">Purpose</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#111827]">
              {aboutContent.missionTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#111827]/75 sm:text-base">
              {aboutContent.mission}
            </p>
          </div>

          <div className="rounded-2xl border border-[#111827]/10 bg-white p-8">
            <p className="text-xs font-semibold tracking-wider text-[#6D28D9]">Direction</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#111827]">
              {aboutContent.visionTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#111827]/75 sm:text-base">
              {aboutContent.vision}
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#6D28D9]">Principles</p>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-[#111827] sm:text-3xl">
            Core Studio Values
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#111827]/70 sm:text-base">
            Every design project—from a single event flyer to a full brand identity—is guided by
            five clear commitments.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {aboutContent.values.map((value, idx) => (
            <div
              key={value.title}
              className="rounded-xl border border-[#111827]/10 bg-white p-6"
            >
              <span className="text-xs font-semibold tabular-nums text-[#6D28D9]">
                0{idx + 1}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-[#111827]">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#111827]/70">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-[#111827]/10 pt-8">
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5B21B6]"
          >
            <span>Explore Our Portfolio</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#111827]/20 px-5 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:bg-[#F3F4F6]"
          >
            <span>Start a Design Request</span>
          </button>
        </div>
      </section>
    </div>
  );
}
