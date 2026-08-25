import React, { useState } from 'react';
import { ArrowDown, Phone, MapPin, CheckCircle2, Award, BookOpen, Sparkles, UserCheck, Instagram, ExternalLink } from 'lucide-react';
import { CONTACT_INFO } from '../types';
import { DRIVE_IDS, getDriveImageUrl, getDriveExportUrl } from '../utils/images';

export const Hero: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const javedSirImgUrl = getDriveImageUrl(DRIVE_IDS.javedSir);

  return (
    <section id="hero-section" className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 pt-8 sm:pt-14 pb-16 sm:pb-24 border-b border-slate-200/70">
      {/* Subtle architectural background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Big Instagram Highlight Banner at the Front */}
        <div className="mb-8">
          <a
            id="front-big-instagram-banner"
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white shadow-xl hover:shadow-2xl hover:scale-[1.01] active:scale-[0.99] transition-all overflow-hidden border border-white/20"
          >
            {/* Background shimmer and decorative circles */}
            <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/10 blur-xl group-hover:scale-125 transition-transform" />
            <div className="absolute -left-8 -bottom-8 w-36 h-36 rounded-full bg-black/10 blur-xl" />

            {/* Left side: Big Instagram Logo & Info */}
            <div className="relative z-10 flex items-center gap-4 text-center sm:text-left">
              {/* BIG INSTA LOGO CONTAINER */}
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/20 backdrop-blur-md border-2 border-white/40 flex items-center justify-center shadow-lg group-hover:rotate-6 group-hover:scale-110 transition-all shrink-0">
                <Instagram className="w-8 h-8 sm:w-10 sm:h-10 text-white drop-shadow-md" />
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/30 backdrop-blur-xs text-[11px] font-bold tracking-wider uppercase text-amber-200">
                    Official Instagram
                  </span>
                  <span className="text-xs font-semibold text-white/90">
                    @rankersacademy_._
                  </span>
                </div>
                <h3 className="text-base sm:text-xl font-extrabold text-white tracking-tight mt-0.5 drop-shadow-xs">
                  Follow Rankers Academy on Instagram
                </h3>
                <p className="text-xs sm:text-sm text-white/90 font-medium">
                  Daily batch updates, student highlights, tips & reels from Javed Sir
                </p>
              </div>
            </div>

            {/* Right side: Action Button */}
            <div className="relative z-10 shrink-0">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-950 font-bold text-sm shadow-md group-hover:bg-amber-300 group-hover:text-slate-950 transition-colors">
                <Instagram className="w-4 h-4 text-[#e1306c]" />
                <span>Follow on Instagram</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </div>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Academic Branding & Value Proposition */}
          <div className="lg:col-span-7 space-y-7 text-left">
            
            {/* Academic Credential Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span id="badge-guidance" className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-900 text-white tracking-wide shadow-xs">
                <UserCheck className="w-3.5 h-3.5 text-amber-400" />
                Under the guidance of Javed Sir
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200">
                <Sparkles className="w-3 h-3 text-amber-600" />
                Classes 6th to 10th
              </span>
            </div>

            {/* Main Brand Name & Authority */}
            <div className="space-y-3">
              <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 font-['Cinzel',serif]">
                RANKERS ACADEMY
              </h1>
              
              <div className="inline-block border-l-2 border-slate-900 pl-3">
                <p className="text-lg sm:text-xl font-medium text-slate-700">
                  Under the guidance of <span className="text-slate-950 font-bold">Javed Sir</span>
                </p>
              </div>

              {/* Tagline */}
              <p id="hero-tagline" className="text-2xl sm:text-3xl font-semibold text-slate-900 pt-1 tracking-tight leading-snug">
                Building Strong Foundations. <br className="hidden sm:inline" />
                <span className="text-slate-800 font-bold border-b-2 border-amber-400 pb-0.5">Creating Future Rankers.</span>
              </p>
            </div>

            {/* Concise Mission / Academic Focus */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              A disciplined coaching institute in Mahisouri, Jamui committed to conceptual understanding, daily structured practice, and personal academic mentorship for middle and secondary school students.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                id="hero-view-classes-btn"
                href="#classes"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-base font-semibold text-white bg-slate-950 hover:bg-slate-800 active:scale-[0.99] transition-all shadow-sm group"
              >
                <span>View Classes</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </a>

              <a
                id="hero-instagram-btn"
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-base font-bold text-white bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-95 active:scale-[0.99] transition-all shadow-md"
              >
                <Instagram className="w-5 h-5 text-white" />
                <span>Instagram Page</span>
              </a>

              <a
                id="hero-contact-us-btn"
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-base font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 active:scale-[0.99] transition-all"
              >
                <span>Contact</span>
              </a>
            </div>

            {/* Quick trust metrics/points */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-slate-200/80">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Concept-First Teaching</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Small Focused Batches</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-700 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Mahisouri, Jamui</span>
              </div>
            </div>

          </div>

          {/* Right Column: Official Javed Sir Portrait Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md">
              
              {/* Decorative background aura & frame */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-slate-900 to-slate-700 rounded-2xl opacity-15 blur-sm" />
              
              <div className="relative bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 shadow-lg">
                
                {/* Official Image Container */}
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 border border-slate-100">
                  <img
                    id="javed-sir-official-image"
                    src={javedSirImgUrl}
                    alt="Javed Sir - Mentor at Rankers Academy"
                    className={`w-full h-full object-cover object-top transition-opacity duration-300 ${
                      imageLoaded ? 'opacity-100' : 'opacity-90'
                    }`}
                    onLoad={() => setImageLoaded(true)}
                    onError={(e) => {
                      // Fallback to export thumbnail URL if direct CDN fails
                      if (!imageError) {
                        setImageError(true);
                        (e.target as HTMLImageElement).src = getDriveExportUrl(DRIVE_IDS.javedSir);
                      }
                    }}
                    referrerPolicy="no-referrer"
                  />

                  {/* Subtle bottom gradient on image for tag legibility */}
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent pointer-events-none" />
                  
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="inline-block px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-500 text-slate-950 uppercase tracking-wider mb-1">
                      Lead Mentor
                    </span>
                    <h3 className="text-lg font-bold tracking-tight text-white drop-shadow-sm">
                      Javed Sir
                    </h3>
                    <p className="text-xs text-slate-200">
                      Senior Educator • Rankers Academy
                    </p>
                  </div>
                </div>

                {/* Card Footer Tag with Instagram link */}
                <div className="mt-3.5 px-2 py-1.5 bg-slate-50 rounded-lg flex items-center justify-between border border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-medium text-slate-700">Dedicated Faculty Mentorship</span>
                  </div>
                  <a
                    href={CONTACT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#e1306c] hover:underline"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </a>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
