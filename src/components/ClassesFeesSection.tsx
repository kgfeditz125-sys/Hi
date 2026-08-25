import React from 'react';
import { Check, ArrowRight, Sparkles, GraduationCap, Calendar } from 'lucide-react';
import { ACADEMY_CLASSES, ClassOffering } from '../types';

export const ClassesFeesSection: React.FC = () => {
  return (
    <section id="classes" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-200 text-slate-800 uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5 text-slate-700" />
            Curriculum & Monthly Fees
          </div>

          <h2 id="classes-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 font-['Outfit',sans-serif]">
            Classes We Teach
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Transparent and structured monthly coaching fees for Classes 6th through 10th with continuous guidance by Javed Sir.
          </p>
        </div>

        {/* 5 Classes Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {ACADEMY_CLASSES.map((cls: ClassOffering) => {
            const isSpecial = cls.classNumber === 9 || cls.classNumber === 10;
            return (
              <div
                key={cls.id}
                id={`class-card-${cls.classNumber}`}
                className={`relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 ${
                  isSpecial
                    ? 'bg-white border-2 border-slate-900 shadow-md ring-1 ring-slate-900/5'
                    : 'bg-white border border-slate-200 shadow-xs hover:border-slate-300'
                }`}
              >
                {/* Top Badge if any */}
                {cls.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-[11px] font-bold bg-slate-900 text-amber-300 uppercase tracking-wider shadow-xs">
                      <Sparkles className="w-3 h-3 text-amber-400" />
                      {cls.badge}
                    </span>
                  </div>
                )}

                <div>
                  {/* Class Header */}
                  <div className="border-b border-slate-100 pb-4">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Secondary Batch
                    </span>
                    <h3 className="text-2xl font-bold text-slate-950 font-['Outfit',sans-serif] mt-0.5">
                      {cls.standard}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                      {cls.description}
                    </p>
                  </div>

                  {/* Fee Display */}
                  <div className="py-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold text-slate-950 tracking-tight">
                        {cls.feeFormatted}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        / month
                      </span>
                    </div>
                    <span className="text-[11px] text-emerald-700 font-medium bg-emerald-50 px-2 py-0.5 rounded inline-block mt-1">
                      No Hidden Charges
                    </span>
                  </div>

                  {/* Features / Focus list */}
                  <div className="space-y-2.5 pt-2">
                    <p className="text-xs font-semibold text-slate-800 uppercase tracking-wider">
                      Batch Focus:
                    </p>
                    <ul className="space-y-2">
                      {cls.focus.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Card Action */}
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <a
                    href="#contact"
                    className={`w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors ${
                      isSpecial
                        ? 'bg-slate-900 text-white hover:bg-slate-800'
                        : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                    }`}
                  >
                    <span>Inquire for {cls.standard}</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

        {/* Fee policy note */}
        <div className="mt-8 bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-slate-700 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Monthly Fee Cycle & Regular Batch Timings
              </p>
              <p className="text-xs text-slate-500">
                Coaching fee is payable on a monthly basis. Timings and schedules are coordinated directly with Javed Sir.
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="text-xs font-semibold text-slate-900 hover:underline whitespace-nowrap"
          >
            Confirm Batch Schedule →
          </a>
        </div>

      </div>
    </section>
  );
};
