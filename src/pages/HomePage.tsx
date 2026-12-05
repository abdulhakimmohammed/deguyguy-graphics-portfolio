import { ArrowRight, CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { aboutContent } from '../data/about';
import { PortfolioProject, portfolioProjects } from '../data/projects';
import { studioServices } from '../data/services';
import { PageId, siteConfig } from '../data/siteConfig';
import { ProjectCard } from '../components/ProjectCard';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectProject: (project: PortfolioProject) => void;
  onRequestService: (serviceName: string, projectTitle?: string) => void;
}

export function HomePage({
  onNavigate,
  onSelectProject,
  onRequestService,
}: HomePageProps) {
  const featuredProjects = portfolioProjects.filter((p) => p.featuredOnHome).slice(0, 6);
  const heroShowcase = [
    portfolioProjects[0], // The Living House
    portfolioProjects[1], // Stravio Brand Identity
    portfolioProjects[2], // Mr & Mrs Narrow Naming Ceremony
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[#111827]/10 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider text-[#6D28D9]">
              {siteConfig.businessName} · {siteConfig.slogan}
            </p>
            <h1 className="mt-4 text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#111827] sm:text-5xl lg:text-[3.5rem]">
              {siteConfig.headline}
            </h1>
            <p className="mt-3 font-display text-lg font-semibold text-[#6D28D9]">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#111827]/75 sm:text-lg">
              {siteConfig.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#6D28D9] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#5B21B6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9]"
              >
                <span>View Our Work</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#111827]/20 bg-white px-6 py-3 text-sm font-semibold text-[#111827] whitespace-nowrap transition-colors duration-150 hover:border-[#111827] hover:bg-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827]"
              >
                <span>Get a Design</span>
              </button>
            </div>

            <p className="mt-7 text-xs leading-relaxed text-[#111827]/60">
              {siteConfig.audienceSummary}
            </p>
          </div>

          {/* Hero Artwork Composition — uncropped real client work */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-[#111827]/10 bg-[#F3F4F6] p-4 sm:p-5">
              <button
                type="button"
                onClick={() => onSelectProject(heroShowcase[0])}
                aria-label={`View ${heroShowcase[0].title}`}
                className="group col-span-1 cursor-pointer overflow-hidden rounded-xl border border-[#111827]/10 bg-white p-2 text-left transition-transform duration-200 hover:-translate-y-0.5"
              >
                <img
                  src={heroShowcase[0].imageSrc}
                  alt={heroShowcase[0].title}
                  referrerPolicy="no-referrer"
                  className="block h-auto w-full rounded-lg"
                />
              </button>

              <div className="col-span-1 flex flex-col gap-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(heroShowcase[1])}
                  aria-label={`View ${heroShowcase[1].title}`}
                  className="group cursor-pointer overflow-hidden rounded-xl border border-[#111827]/10 bg-white p-2 text-left transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <img
                    src={heroShowcase[1].imageSrc}
                    alt={heroShowcase[1].title}
                    referrerPolicy="no-referrer"
                    className="block h-auto w-full rounded-lg"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject(heroShowcase[2])}
                  aria-label={`View ${heroShowcase[2].title}`}
                  className="group cursor-pointer overflow-hidden rounded-xl border border-[#111827]/10 bg-white p-2 text-left transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <img
                    src={heroShowcase[2].imageSrc}
                    alt={heroShowcase[2].title}
                    referrerPolicy="no-referrer"
                    className="block h-auto w-full rounded-lg"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Portfolio Preview */}
      <section className="bg-[#F3F4F6] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-[#111827]/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#6D28D9]">
                Selected Portfolio
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
                Recent Design Work
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#111827]/70">
                Authentic posters, flyers, invitations, and promotional graphics produced for real
                businesses, institutions, and ceremonies. Click any piece to inspect full size.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#6D28D9] whitespace-nowrap transition-colors hover:text-[#5B21B6]"
            >
              <span>View All {portfolioProjects.length} Projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
                onRequestSimilar={(p) => onRequestService(p.requestedServiceName, p.title)}
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#111827] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937]"
            >
              <span>Explore Full Portfolio Gallery</span>
              <ArrowRight className="h-4 w-4 text-[#A78BFA]" />
            </button>
          </div>
        </div>
      </section>

      {/* Studio Introduction & Why Choose Us (Deep Navy Contrast Section) */}
      <section className="bg-[#111827] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#A78BFA]">
                About the Studio
              </p>
              <h2 className="mt-2 text-balance font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                Independent Design Craft by {siteConfig.ownerName}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                {aboutContent.intro}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="mt-6 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#A78BFA] transition-colors hover:text-white"
              >
                <span>Read Our Story & Values</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#A78BFA]">Why Choose Us</p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {aboutContent.whyChooseUs.map((item, idx) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                      <h3 className="font-display text-base font-semibold text-white">
                        0{idx + 1}. {item.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/70">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-[#111827]/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#6D28D9]">What We Design</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
                Studio Services
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#111827]/70">
                Tailored graphic design services built around clear communication, strong visual
                hierarchy, and reliable delivery.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#6D28D9] whitespace-nowrap transition-colors hover:text-[#5B21B6]"
            >
              <span>All 7 Services</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {studioServices.slice(0, 6).map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-[#111827]/10 bg-white p-6 transition-colors hover:border-[#6D28D9]/35"
              >
                <div>
                  <span className="text-xs font-semibold tabular-nums text-[#6D28D9]">
                    {service.number}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#111827]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#111827]/70">
                    {service.summary}
                  </p>
                </div>
                <div className="mt-5 border-t border-[#111827]/8 pt-4">
                  <button
                    type="button"
                    onClick={() => onRequestService(service.title)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#6D28D9] transition-colors hover:text-[#5B21B6]"
                  >
                    <span>Request Quotation</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Call-to-Action Band */}
      <section className="border-t border-[#111827]/10 bg-[#F3F4F6] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-[#111827] p-8 text-white sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wider text-[#A78BFA]">
                Start Your Project
              </p>
              <h2 className="mt-2 text-balance font-display text-2xl font-bold text-white sm:text-3xl">
                Ready to turn your next idea into a standout design?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                Send your brief directly via WhatsApp, email, or the project enquiry form for a
                fast, custom quotation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#6D28D9] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#5B21B6]"
              >
                <MessageCircle className="h-4 w-4 text-[#A78BFA]" />
                <span>WhatsApp Studio</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-white/10"
              >
                <Mail className="h-4 w-4 text-[#A78BFA]" />
                <span>Request a Quote</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
