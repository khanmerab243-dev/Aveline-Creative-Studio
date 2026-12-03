import React, { useState, useEffect } from 'react';
import { headerNavigationLinks } from '../data/studioData';
import { BrandLogo } from './BrandLogo';
import { Menu, X, ArrowRight } from 'lucide-react';

interface HeaderProps {
  onOpenContact: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection('contact');
        return;
      }

      const sections = ['home', 'about', 'services', 'contact'];
      let current = 'home';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    setActiveSection(targetId);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', href);
    }
  };

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 py-3 px-4 sm:px-6 md:px-8 ${
          isScrolled
            ? 'bg-[#FFF9F8]/95 backdrop-blur-md shadow-[0_4px_24px_rgba(131,29,61,0.08)] border-b border-[#F7C8D3]/80'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 lg:gap-8">
          {/* Khubsurat Soft Light Pink & Deep Dark Pink Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group inline-flex items-center whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E2A4B] rounded-xl"
            id="brand-logo-link"
            aria-label="Aveline Creative Studio — Home"
          >
            <BrandLogo />
          </a>

          {/* Desktop Navigation */}
          <nav
            id="desktop-navigation"
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 bg-[#FFFFFF]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#F7C8D3]/80 shadow-[0_2px_12px_rgba(131,29,61,0.05)]"
          >
            {headerNavigationLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`relative px-3.5 py-1.5 text-sm font-medium transition-all duration-200 rounded-full whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#831D3D] bg-[#FCE5E9] font-semibold'
                      : 'text-[#756B70] hover:text-[#831D3D] hover:bg-[#FCE5E9]/50'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right CTA Button & Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenContact}
              id="header-cta-button"
              className="group hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#9E2A4B] text-white font-sans text-sm font-medium shadow-[0_4px_16px_rgba(158,42,75,0.25)] hover:bg-[#831D3D] hover:shadow-[0_6px_20px_rgba(131,29,61,0.35)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Let's Talk</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              className="md:hidden w-11 h-11 rounded-full bg-[#FCE5E9] border border-[#F7C8D3] flex items-center justify-center text-[#831D3D] hover:bg-[#F7C8D3] transition-colors shadow-xs cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-backdrop"
          className="fixed inset-0 z-30 bg-[#292326]/40 backdrop-blur-sm md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            id="mobile-nav-menu"
            role="dialog"
            aria-label="Mobile Navigation"
            className="absolute top-20 left-4 right-4 max-w-md mx-auto max-h-[calc(100vh-6rem)] overflow-y-auto bg-[#FFFFFF] rounded-2xl border border-[#F7C8D3] shadow-2xl p-6 flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#F0DDE1]">
              <span className="font-serif font-semibold text-[#831D3D]">Navigation</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close Menu"
                className="text-xs font-medium text-[#756B70] hover:text-[#831D3D] px-2 py-1 rounded-lg hover:bg-[#FCE5E9] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>

            <nav className="flex flex-col gap-1 py-1" aria-label="Mobile Navigation Links">
              {headerNavigationLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`px-3.5 py-3 rounded-xl text-base font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-[#FCE5E9] text-[#831D3D] font-semibold'
                        : 'text-[#292326] hover:bg-[#FCE5E9]/70 hover:text-[#831D3D]'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowRight className="w-4 h-4 text-[#9E2A4B]/60" />
                  </a>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-[#F0DDE1] flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full py-3 rounded-full bg-[#9E2A4B] text-white font-medium text-center shadow-md hover:bg-[#831D3D] transition-colors cursor-pointer"
              >
                Let's Talk
              </button>
              <p className="text-center text-xs text-[#756B70] mt-1">
                Available for projects • Q2/Q3 2026
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
