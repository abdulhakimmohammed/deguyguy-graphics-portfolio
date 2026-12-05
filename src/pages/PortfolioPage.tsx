import { useMemo, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  CategoryId,
  PortfolioProject,
  portfolioCategories,
  portfolioProjects,
} from '../data/projects';
import { buildWhatsAppEnquiryUrl } from '../data/siteConfig';
import { ProjectCard } from '../components/ProjectCard';

interface PortfolioPageProps {
  onSelectProject: (project: PortfolioProject) => void;
  onRequestService: (serviceName: string, projectTitle?: string) => void;
}

export function PortfolioPage({ onSelectProject, onRequestService }: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      all: portfolioProjects.length,
      'flyers-posters': 0,
      'logos-branding': 0,
      'business-cards': 0,
      'social-media': 0,
      'invitation-cards': 0,
      other: 0,
    };

    for (const project of portfolioProjects) {
      for (const cat of project.categories) {
        counts[cat] += 1;
      }
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return portfolioProjects;
    return portfolioProjects.filter((project) => project.categories.includes(activeCategory));
  }, [activeCategory]);

  const activeCategoryMeta = portfolioCategories.find((c) => c.id === activeCategory);

  return (
    <div className="bg-[#F3F4F6] min-h-[75vh]">
      {/* Portfolio Header */}
      <section className="border-b border-[#111827]/10 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#6D28D9]">Portfolio Archive</p>
          <h1 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            Selected Graphic Design Projects
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#111827]/75 sm:text-base">
            Every work below is an original design created by Deguyguy Graphics. Select a category
            to filter the archive, or click any design to inspect the full artwork without cropping.
          </p>

          {/* Interactive Category Filters */}
          <div
            role="tablist"
            aria-label="Portfolio categories"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {portfolioCategories.map((category) => {
              const isSelected = activeCategory === category.id;
              const count = categoryCounts[category.id];
              return (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] sm:text-sm ${
                    isSelected
                      ? 'bg-[#6D28D9] text-white'
                      : 'border border-[#111827]/12 bg-[#F3F4F6] text-[#111827]/80 hover:border-[#6D28D9]/40 hover:text-[#111827]'
                  }`}
                >
                  <span>{category.label}</span>
                  <span
                    className={`tabular-nums text-xs ${
                      isSelected ? 'text-[#A78BFA]' : 'text-[#111827]/50'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        {filteredProjects.length > 0 ? (
          <>
            <div className="mb-6 flex items-center justify-between text-xs font-medium text-[#111827]/60">
              <span>
                Showing {filteredProjects.length}{' '}
                {filteredProjects.length === 1 ? 'project' : 'projects'} in{' '}
                {activeCategoryMeta?.label}
              </span>
              <span>Click any artwork for full-screen preview</span>
            </div>

            <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={onSelectProject}
                  onRequestSimilar={(p) => onRequestService(p.requestedServiceName, p.title)}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="mx-auto max-w-2xl rounded-2xl border border-[#111827]/10 bg-white p-8 text-center sm:p-12">
            <p className="text-xs font-semibold tracking-wider text-[#6D28D9]">
              {activeCategoryMeta?.label}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#111827]">
              Custom {activeCategoryMeta?.label} Available on Request
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#111827]/70 sm:text-base">
              {activeCategoryMeta?.emptyHint ||
                'New samples for this category are being prepared for the gallery. Reach out directly to discuss your project or request a custom design quote.'}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onRequestService(
                    activeCategory === 'logos-branding'
                      ? 'Logo Design and Branding'
                      : 'Business Card Design'
                  )
                }
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5B21B6]"
              >
                <span>Request {activeCategoryMeta?.shortLabel} Quote</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={buildWhatsAppEnquiryUrl(
                  `Hello Deguyguy Graphics, I would like to enquire about ${activeCategoryMeta?.label}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#111827]/15 px-5 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:bg-[#F3F4F6]"
              >
                <MessageCircle className="h-4 w-4 text-[#6D28D9]" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
