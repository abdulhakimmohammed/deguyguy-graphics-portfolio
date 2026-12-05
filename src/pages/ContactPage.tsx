import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MessageCircle } from 'lucide-react';
import { studioServices } from '../data/services';
import {
  buildMailtoUrl,
  buildWhatsAppEnquiryUrl,
  siteConfig,
} from '../data/siteConfig';

interface ContactPageProps {
  preselectedService?: string;
  referenceProjectTitle?: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  serviceRequired?: string;
  projectDescription?: string;
}

export function ContactPage({
  preselectedService,
  referenceProjectTitle,
}: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [serviceRequired, setServiceRequired] = useState(
    preselectedService || studioServices[0].title
  );
  const [projectDescription, setProjectDescription] = useState(
    referenceProjectTitle
      ? `I would like a design similar in style or quality to "${referenceProjectTitle}". `
      : ''
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setServiceRequired(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (referenceProjectTitle) {
      setProjectDescription(
        `I would like a design similar to "${referenceProjectTitle}". Here are my project details: `
      );
    }
  }, [referenceProjectTitle]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedDesc = projectDescription.trim();

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!serviceRequired) {
      nextErrors.serviceRequired = 'Please select the service you require.';
    }

    if (trimmedDesc.length < 12) {
      nextErrors.projectDescription =
        'Please share a short description of your project (at least 12 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    const formattedBrief = [
      `Hello Deguyguy Graphics,`,
      ``,
      `New Design Project Enquiry`,
      `Name: ${fullName.trim()}`,
      `Email: ${email.trim()}`,
      `Service Required: ${serviceRequired}`,
      `Project Details: ${projectDescription.trim()}`,
    ].join('\n');

    setSubmittedBrief(formattedBrief);
    setCopied(false);
  };

  const handleCopyBrief = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#F3F4F6] min-h-[75vh]">
      {/* Header */}
      <section className="border-b border-[#111827]/10 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#6D28D9]">
            Contact & Project Enquiry
          </p>
          <h1 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
            Let&apos;s Bring Your Ideas to Life.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#111827]/75 sm:text-lg">
            Reach out directly via WhatsApp or email, or prepare your project brief below to send
            your quotation request straight to {siteConfig.ownerName}.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Verified Direct Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl bg-[#111827] p-7 text-white sm:p-8">
              <p className="text-xs font-semibold tracking-wider text-[#A78BFA]">
                Direct Channels
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">
                Speak Directly with the Studio
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Fastest response for quotations, flyer briefs, event designs, and brand identity
                requests.
              </p>

              <div className="mt-6 space-y-4">
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs font-medium text-white/60">WhatsApp</p>
                  <p className="mt-1 font-display text-lg font-semibold text-white">
                    {siteConfig.contact.whatsappDisplay}
                  </p>
                  <a
                    href={siteConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#6D28D9] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5B21B6]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#A78BFA]" />
                    <span>Message on WhatsApp</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs font-medium text-white/60">Email Address</p>
                  <p className="mt-1 break-all text-sm font-semibold text-white sm:text-base">
                    {siteConfig.contact.email}
                  </p>
                  <a
                    href={siteConfig.contact.emailUrl}
                    className="mt-3 inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <Mail className="h-4 w-4 text-[#A78BFA]" />
                    <span>Send an Email</span>
                  </a>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs font-semibold tracking-wider text-[#A78BFA]">
                  Social Media
                </p>
                <div className="mt-2.5 space-y-1.5 text-sm text-white/70">
                  {siteConfig.socials.map((social) => (
                    <div key={social.name} className="flex items-center justify-between">
                      <span>{social.name}</span>
                      {social.url ? (
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#A78BFA] hover:underline"
                        >
                          Open Profile
                        </a>
                      ) : (
                        <span className="text-xs text-white/50">{social.statusNote}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Project Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#111827]/10 bg-white p-7 sm:p-9">
              <h2 className="font-display text-2xl font-bold text-[#111827]">
                Project Enquiry Form
              </h2>
              <p className="mt-1.5 text-sm text-[#111827]/70">
                Complete your project details below to generate a ready-to-send brief for WhatsApp
                or email.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-[#111827]"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="Your name or organization"
                    className={`mt-1.5 w-full rounded-lg border px-4 py-2.5 text-sm text-[#111827] placeholder:text-[#111827]/40 focus:outline-2 focus:outline-[#6D28D9] ${
                      errors.fullName ? 'border-red-600 bg-red-50/40' : 'border-[#111827]/18 bg-white'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[#111827]">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    className={`mt-1.5 w-full rounded-lg border px-4 py-2.5 text-sm text-[#111827] placeholder:text-[#111827]/40 focus:outline-2 focus:outline-[#6D28D9] ${
                      errors.email ? 'border-red-600 bg-red-50/40' : 'border-[#111827]/18 bg-white'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="serviceRequired"
                    className="block text-sm font-semibold text-[#111827]"
                  >
                    Service Required
                  </label>
                  <select
                    id="serviceRequired"
                    value={serviceRequired}
                    onChange={(e) => setServiceRequired(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#111827]/18 bg-white px-4 py-2.5 text-sm text-[#111827] focus:outline-2 focus:outline-[#6D28D9]"
                  >
                    {studioServices.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="projectDescription"
                    className="block text-sm font-semibold text-[#111827]"
                  >
                    Project Description
                  </label>
                  <textarea
                    id="projectDescription"
                    rows={5}
                    value={projectDescription}
                    onChange={(e) => {
                      setProjectDescription(e.target.value);
                      if (errors.projectDescription) {
                        setErrors((prev) => ({ ...prev, projectDescription: undefined }));
                      }
                    }}
                    placeholder="Share your text details, preferred colors, dimensions, event date, or target deadline..."
                    className={`mt-1.5 w-full rounded-lg border px-4 py-2.5 text-sm text-[#111827] placeholder:text-[#111827]/40 focus:outline-2 focus:outline-[#6D28D9] ${
                      errors.projectDescription
                        ? 'border-red-600 bg-red-50/40'
                        : 'border-[#111827]/18 bg-white'
                    }`}
                  />
                  {errors.projectDescription && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.projectDescription}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-lg bg-[#6D28D9] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5B21B6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9]"
                >
                  Prepare &amp; Send Enquiry
                </button>
              </form>

              {/* Honest Direct Delivery Panel */}
              {submittedBrief && (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-[#6D28D9]/30 bg-[#6D28D9]/[0.04] p-5"
                >
                  <h3 className="font-display text-base font-bold text-[#111827]">
                    Your Enquiry Brief Is Ready to Send
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#111827]/75 sm:text-sm">
                    This site connects you directly with {siteConfig.businessName} without storing
                    your details on a third-party server. Choose your preferred channel below to
                    deliver your brief immediately:
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <a
                      href={buildWhatsAppEnquiryUrl(submittedBrief)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#6D28D9] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5B21B6]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#A78BFA]" />
                      <span>Send via WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    <a
                      href={buildMailtoUrl(
                        `Design Quotation Request: ${serviceRequired}`,
                        submittedBrief
                      )}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#111827] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1F2937]"
                    >
                      <Mail className="h-4 w-4 text-[#A78BFA]" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#111827]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] transition-colors hover:bg-[#F3F4F6]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#6D28D9]" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#6D28D9]" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
