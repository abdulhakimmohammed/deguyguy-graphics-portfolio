import { Mail, MessageCircle } from 'lucide-react';
import { PageId, siteConfig } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#111827] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <BrandLogo variant="dark" layout="stacked" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {siteConfig.tagline} Independent graphic design studio owned by{' '}
              {siteConfig.ownerName}, delivering flyers, posters, brand identities, invitations,
              and social media graphics.
            </p>
            <p className="mt-4 text-xs font-semibold tracking-wider text-[#A78BFA]">
              {siteConfig.slogan}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">Studio</h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.navigation.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="cursor-pointer text-sm text-white/70 transition-colors hover:text-[#A78BFA]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Socials */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white">Direct Contact</h3>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white/80 transition-colors hover:text-[#A78BFA]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
              </a>
              <a
                href={siteConfig.contact.emailUrl}
                className="flex items-center gap-2.5 break-all text-white/80 transition-colors hover:text-[#A78BFA]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                <span>{siteConfig.contact.email}</span>
              </a>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="text-xs font-medium text-white/60">Social Channels</p>
              <div className="mt-2 flex flex-wrap gap-4 text-xs text-white/70">
                {siteConfig.socials.map((social) =>
                  social.url ? (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-white transition-colors hover:text-[#A78BFA]"
                    >
                      {social.name}
                    </a>
                  ) : (
                    <span key={social.name} className="text-white/50">
                      {social.name}: {social.statusNote}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.businessName}. All rights reserved.
          </p>
          <p>Studio Owner: {siteConfig.ownerName}</p>
        </div>
      </div>
    </footer>
  );
}
