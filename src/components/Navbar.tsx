import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageId, siteConfig } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onRequestDesign: () => void;
}

export function Navbar({ activePage, onNavigate, onRequestDesign }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#111827]/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          aria-label="Deguyguy Graphics Home"
          className="cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D28D9]"
        >
          <BrandLogo variant="light" layout="horizontal" />
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {siteConfig.navigation.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative cursor-pointer py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D28D9] ${
                  isActive
                    ? 'text-[#6D28D9] font-semibold'
                    : 'text-[#111827]/75 hover:text-[#111827]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#6D28D9]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (+ mobile menu trigger) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onRequestDesign();
            }}
            className="hidden cursor-pointer rounded-lg bg-[#6D28D9] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#5B21B6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] sm:inline-flex"
          >
            Get a Design
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#111827]/12 text-[#111827] transition-colors hover:bg-[#F3F4F6] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#111827]/10 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {siteConfig.navigation.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#6D28D9]/8 text-[#6D28D9] font-semibold'
                      : 'text-[#111827] hover:bg-[#F3F4F6]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs font-medium text-[#6D28D9]">Active</span>}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestDesign();
              }}
              className="mt-2 w-full cursor-pointer rounded-lg bg-[#6D28D9] px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#5B21B6]"
            >
              Get a Design
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
