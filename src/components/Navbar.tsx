import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Instagram, Lock, Menu, X, ArrowRight, ShieldCheck, GraduationCap } from 'lucide-react';
import { CONTACT_INFO } from '../types';
import { DRIVE_IDS, getDriveImageUrl } from '../utils/images';

interface NavbarProps {
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAdmin }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Classes & Fees', href: '#classes' },
    { label: 'Class 9 Batch', href: '#class9' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Utility Bar */}
      <div id="top-announcement-bar" className="bg-[#0f172a] text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 flex-wrap">
            <a 
              id="top-phone-link"
              href={CONTACT_INFO.phoneTel} 
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{CONTACT_INFO.phoneDisplay}</span>
            </a>
            <span className="hidden sm:inline text-slate-600">|</span>
            <a 
              id="top-maps-link"
              href={CONTACT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span className="truncate max-w-[280px]">Gayatri Mandir, Mahisouri Jamui</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              id="top-instagram-link"
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-slate-300 hover:text-pink-400 transition-colors"
              title="Official Instagram Page"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Instagram</span>
            </a>
            <a
              id="top-maps-btn"
              href={CONTACT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-slate-300 hover:text-blue-400 transition-colors"
              title="Google Maps Location"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Google Maps</span>
            </a>
            <span className="text-slate-700">|</span>
            <button
              id="top-admin-trigger-btn"
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 px-2 py-0.5 rounded text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              title="Teacher Fee Management Portal"
            >
              <Lock className="w-3 h-3" />
              <span>Teacher Portal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        id="main-navigation-header"
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-3'
            : 'bg-white border-b border-slate-100 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand Identity */}
          <a id="brand-logo-link" href="#" className="flex items-center gap-3.5 group">
            <div className="w-11 h-11 rounded-xl bg-slate-900 flex items-center justify-center overflow-hidden shadow-sm border border-slate-800 shrink-0">
              {!logoError ? (
                <img
                  src={getDriveImageUrl(DRIVE_IDS.logo)}
                  alt="Rankers Academy Logo"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  onError={() => setLogoError(true)}
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full bg-[#1e293b] flex items-center justify-center text-amber-400 font-bold text-lg font-['Cinzel',serif]">
                  RA
                </div>
              )}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-['Cinzel',serif] tracking-wider text-lg sm:text-xl font-bold text-slate-900 uppercase">
                  RANKERS ACADEMY
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Under the guidance of <span className="text-slate-900 font-semibold">Javed Sir</span>
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-slate-900 hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              id="nav-instagram-btn"
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg text-white bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-90 shadow-xs transition-all"
              title="Rankers Academy Instagram"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram</span>
            </a>

            <a
              id="nav-call-btn"
              href={CONTACT_INFO.phoneTel}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              <Phone className="w-4 h-4 text-slate-600" />
              <span>Call</span>
            </a>
            <a
              id="nav-contact-cta"
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg text-white bg-slate-900 hover:bg-slate-800 shadow-sm transition-colors"
            >
              <span>Admission</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div id="mobile-navigation-dropdown" className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
              <a
                href={CONTACT_INFO.phoneTel}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 bg-slate-100 text-center"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-white bg-slate-900 text-center"
              >
                <span>Admissions</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-slate-500 px-2">
              <a href={CONTACT_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-pink-600">
                <Instagram className="w-3.5 h-3.5" /> Instagram
              </a>
              <a href={CONTACT_INFO.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-blue-600">
                <MapPin className="w-3.5 h-3.5" /> Google Maps
              </a>
              <button onClick={() => { setMobileMenuOpen(false); onOpenAdmin(); }} className="flex items-center gap-1 hover:text-slate-900 font-medium">
                <Lock className="w-3 h-3" /> Teacher Login
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
