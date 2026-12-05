import { useState } from 'react';
import { Expand, Image as ImageIcon } from 'lucide-react';
import { PortfolioProject } from '../data/projects';

interface ProjectCardProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
  onRequestSimilar?: (project: PortfolioProject) => void;
}

/**
 * Displays an original uploaded graphic design inside a clean museum-grade matte frame
 * without distorting, stretching, or cropping the artwork.
 */
export function ProjectCard({ project, onSelect, onRequestSimilar }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group break-inside-avoid rounded-xl border border-[#111827]/10 bg-white transition-all duration-200 hover:border-[#6D28D9]/35 hover:shadow-lg hover:shadow-[#111827]/5">
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative block w-full cursor-pointer overflow-hidden rounded-t-xl bg-[#F3F4F6] p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9]"
        aria-label={`View full preview of ${project.title}`}
      >
        <div className="relative overflow-hidden rounded-lg bg-[#111827]/5">
          {!imageError ? (
            <img
              src={project.imageSrc}
              alt={project.title}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.015]"
            />
          ) : (
            <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-[#F3F4F6] p-6 text-center text-[#111827]/60">
              <ImageIcon className="h-7 w-7 text-[#6D28D9]" />
              <p className="text-sm font-medium text-[#111827]">{project.title}</p>
              <span className="text-xs">Preview unavailable</span>
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#111827]/45 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-[#111827]/90 px-2.5 py-1.5 text-xs font-medium text-white">
              <Expand className="h-3.5 w-3.5 text-[#A78BFA]" />
              View Artwork
            </span>
          </div>
        </div>
      </button>

      <div className="p-4 sm:p-5">
        <div className="text-xs font-medium text-[#6D28D9]">{project.categoryLabel}</div>
        <h3 className="mt-1 font-display text-base font-semibold leading-snug text-[#111827]">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="cursor-pointer text-left transition-colors hover:text-[#6D28D9]"
          >
            {project.title}
          </button>
        </h3>
        {project.description && (
          <p className="mt-2 text-sm leading-relaxed text-[#111827]/70">{project.description}</p>
        )}

        {onRequestSimilar && (
          <div className="mt-4 flex items-center justify-between border-t border-[#111827]/8 pt-3">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="cursor-pointer text-xs font-semibold text-[#111827]/75 transition-colors hover:text-[#111827]"
            >
              Inspect Full Size
            </button>
            <button
              type="button"
              onClick={() => onRequestSimilar(project)}
              className="cursor-pointer text-xs font-semibold text-[#6D28D9] transition-colors hover:text-[#5B21B6]"
            >
              Request Similar Design →
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
