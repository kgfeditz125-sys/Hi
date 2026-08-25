import React from 'react';
import { Phone, MapPin, Instagram, Lock, ArrowUp, GraduationCap } from 'lucide-react';
import { CONTACT_INFO } from '../types';
import { DRIVE_IDS, getDriveImageUrl } from '../utils/images';

interface FooterProps {
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="website-footer" className="bg-[#0f172a] text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Tagline */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center overflow-hidden border border-slate-700">
                <img
                  src={getDriveImageUrl(DRIVE_IDS.logo)}
                  alt="Rankers Academy"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
              <div>
                <h3 className="font-['Cinzel',serif] tracking-wider text-lg font-bold text-white uppercase">
                  RANKERS ACADEMY
                </h3>
                <p className="text-xs text-slate-400">
                  Under the guidance of <span className="text-white font-medium">Javed Sir</span>
                </p>
              </div>
            </div>

            <p className="text-base font-semibold text-slate-200">
              Building Strong Foundations. Creating Future Rankers.
            </p>

            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              Comprehensive coaching for Classes 6th, 7th, 8th, 9th, and 10th focusing on conceptual mastery and disciplined practice in Jamui.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                id="footer-instagram-btn"
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-pink-600 hover:text-white text-slate-300 flex items-center justify-center transition-colors border border-slate-700"
                title="Follow Rankers Academy on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                id="footer-maps-btn"
                href={CONTACT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-300 flex items-center justify-center transition-colors border border-slate-700"
                title="View location on Google Maps"
              >
                <MapPin className="w-4 h-4" />
              </a>

              <a
                id="footer-phone-btn"
                href={CONTACT_INFO.phoneTel}
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-300 flex items-center justify-center transition-colors border border-slate-700"
                title="Call Rankers Academy"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold text-white uppercase tracking-wider">
              Quick Navigation
            </p>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#about" className="hover:text-white transition-colors">About Academy</a>
              </li>
              <li>
                <a href="#classes" className="hover:text-white transition-colors">Classes & Fees</a>
              </li>
              <li>
                <a href="#class9" className="hover:text-white transition-colors">Class 9 Batch Spotlight</a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">Contact & Location</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Verified Contact Info */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-bold text-white uppercase tracking-wider">
              Official Contact
            </p>
            
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500">Phone</p>
                  <a href={CONTACT_INFO.phoneTel} className="text-white hover:text-amber-400 font-semibold transition-colors">
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500">Address</p>
                  <p className="text-slate-200">
                    Gayatri Mandir, Near Dr. Amit Ranjan, Mahisouri Jamui
                  </p>
                  <a
                    href={CONTACT_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs text-blue-400 hover:underline mt-1"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Rankers Academy. All rights reserved. Directed by Javed Sir.
          </div>

          <div className="flex items-center gap-4">
            <button
              id="footer-admin-login-link"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-300 transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>Teacher Portal</span>
            </button>

            <span>•</span>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
