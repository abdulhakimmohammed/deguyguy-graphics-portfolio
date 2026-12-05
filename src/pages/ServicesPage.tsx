import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { studioServices } from '../data/services';
import { buildWhatsAppEnquiryUrl } from '../data/siteConfig';

interface ServicesPageProps {
  onRequestService: (serviceName: string) => void;
}

export function ServicesPage({ onRequestService }: ServicesPageProps) {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#111827]/10 bg-[#F3F4F6]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#6D28D9]">Design Services</p>
          <h1 className="mt-2 max-w-3xl text-balance font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
            Creative Services Built Around Your Message
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#111827]/75 sm:text-lg">
            Whether you need a promotional flyer, a fresh brand logo, or event invitation cards,
            every project receives a tailored quotation based on your requirements and timeline.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="divide-y divide-[#111827]/10 border-y border-[#111827]/10">
          {studioServices.map((service) => {
            const whatsappUrl = buildWhatsAppEnquiryUrl(
              `Hello Deguyguy Graphics, I would like to request a quotation for ${service.title}.`
            );

            return (
              <article
                key={service.id}
                className="grid grid-cols-1 gap-6 py-8 sm:py-10 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-5">
                  <span className="text-xs font-semibold tabular-nums text-[#6D28D9]">
                    Service {service.number}
                  </span>
                  <h2 className="mt-1.5 font-display text-2xl font-bold text-[#111827]">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-xs font-medium text-[#111827]/60">
                    Ideal for: {service.idealFor}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <p className="text-sm leading-relaxed text-[#111827]/80 sm:text-base">
                    {service.summary}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs font-medium text-[#111827]/75 sm:text-sm"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2.5 lg:col-span-3 lg:items-end">
                  <button
                    type="button"
                    onClick={() => onRequestService(service.title)}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#5B21B6] lg:w-auto"
                  >
                    <span>Request Quotation</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#111827]/15 px-5 py-2.5 text-sm font-medium text-[#111827] whitespace-nowrap transition-colors hover:bg-[#F3F4F6] lg:w-auto"
                  >
                    <MessageCircle className="h-4 w-4 text-[#6D28D9]" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Quotation Info Box */}
        <div className="mt-12 rounded-2xl bg-[#111827] p-8 text-white sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold text-white">
                Need a custom package or multiple designs?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/75 sm:text-base">
                Share what you are planning—including your event date, business type, or preferred
                dimensions—and we will send a fair, custom quote promptly.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRequestService('General Graphic Design Services')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#6D28D9] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#5B21B6]"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
