import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import { PortfolioProject } from '../data/projects';
import { buildWhatsAppEnquiryUrl } from '../data/siteConfig';

interface LightboxModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasMultiple: boolean;
  onRequestSimilar: (project: PortfolioProject) => void;
}

export function LightboxModal({
  project,
  onClose,
  onPrev,
  onNext,
  hasMultiple,
  onRequestSimilar,
}: LightboxModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft' && hasMultiple) onPrev();
      if (event.key === 'ArrowRight' && hasMultiple) onNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext, hasMultiple]);

  if (!project) return null;

  const whatsappDirectUrl = buildWhatsAppEnquiryUrl(
    `Hello Deguyguy Graphics, I saw "${project.title}" in your portfolio and would like to enquire about a similar design.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/95 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#111827] shadow-2xl lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Artwork Viewport */}
        <div className="relative flex flex-1 items-center justify-center bg-[#0B101B] p-4 sm:p-6">
          <img
            src={project.imageSrc}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="max-h-[58vh] w-auto max-w-full rounded object-contain lg:max-h-[82vh]"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous project"
                className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#111827]/85 text-white transition-colors hover:bg-[#6D28D9]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next project"
                className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#111827]/85 text-white transition-colors hover:bg-[#6D28D9]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Details & Conversion Panel */}
        <div className="flex w-full flex-col justify-between border-t border-white/10 bg-[#111827] p-5 text-white sm:p-6 lg:w-80 lg:shrink-0 lg:border-l lg:border-t-0">
          <div>
            <div className="flex items-start justify-between gap-4">
              <span className="text-xs font-semibold text-[#A78BFA]">{project.categoryLabel}</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h2 id="lightbox-title" className="mt-3 font-display text-xl font-bold leading-snug text-white">
              {project.title}
            </h2>

            {project.description && (
              <p className="mt-3 text-sm leading-relaxed text-white/75">{project.description}</p>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-2.5 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={() => onRequestSimilar(project)}
              className="w-full cursor-pointer rounded-lg bg-[#6D28D9] px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#5B21B6]"
            >
              Request a Similar Design
            </button>
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4 text-[#A78BFA]" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
