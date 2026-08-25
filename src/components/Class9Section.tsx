import React, { useState } from 'react';
import { Users, GraduationCap, CheckCircle2, AlertCircle, Lock } from 'lucide-react';
import { Student } from '../types';
import { DRIVE_IDS, getDriveImageUrl, getDriveExportUrl } from '../utils/images';

interface Class9SectionProps {
  students: Student[];
  onOpenAdmin?: () => void;
}

export const Class9Section: React.FC<Class9SectionProps> = ({ students, onOpenAdmin }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const glimpseImgUrl = getDriveImageUrl(DRIVE_IDS.class9Glimpse);

  return (
    <section id="class9" className="py-14 sm:py-20 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-900 text-amber-300 uppercase tracking-wider">
            <Users className="w-3.5 h-3.5 text-amber-400" />
            Special Batch Spotlight
          </div>

          <h2 id="class9-title" className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 font-['Outfit',sans-serif]">
            Our Class 9 Students
          </h2>

          <p id="class9-subtitle" className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
            Meet the students of our Class 9 foundation batch studying under Javed Sir.
          </p>
        </div>

        {/* 2-Column Content: Glimpse Image & Student Directory */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Left / Top Column: Class 9 Glimpse Visual Image */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-4 shadow-sm">
              
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-200 border border-slate-200">
                <img
                  id="class9-glimpse-image"
                  src={glimpseImgUrl}
                  alt="Class 9 Batch Glimpse - Rankers Academy"
                  className={`w-full h-full object-cover transition-opacity duration-300 ${
                    imageLoaded ? 'opacity-100' : 'opacity-90'
                  }`}
                  onLoad={() => setImageLoaded(true)}
                  onError={(e) => {
                    if (!imageError) {
                      setImageError(true);
                      (e.target as HTMLImageElement).src = getDriveExportUrl(DRIVE_IDS.class9Glimpse);
                    }
                  }}
                  referrerPolicy="no-referrer"
                />

                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/85 to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 text-white flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-amber-300">Class 9 Batch Glimpse</span>
                    <p className="text-sm font-bold text-white">Rankers Academy Session</p>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-white/20 backdrop-blur-xs text-[11px] font-medium text-white">
                    Jamui
                  </span>
                </div>
              </div>

              {/* Caption & Batch Stats */}
              <div className="mt-3 px-1 py-1 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-700">
                  <span className="font-bold text-slate-900">Class 9 Active Batch</span>
                  <span className="font-semibold text-slate-600">8 Dedicated Students</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Focusing on foundation concepts in Physics, Chemistry, Biology, and Mathematics under Javed Sir.
                </p>
              </div>

            </div>
          </div>

          {/* Right Column: Exact 8 Student Grid Cards with Live Fee Status */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50/80 border border-slate-200/90 rounded-2xl p-4 sm:p-6">
              
              <div className="flex flex-wrap items-center justify-between border-b border-slate-200 pb-3.5 mb-4 gap-2">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-950 font-['Outfit',sans-serif]">
                    Class 9 Student Directory
                  </h3>
                  <p className="text-xs text-slate-500">
                    Official Student Directory (8 Members)
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900 text-white text-xs font-semibold">
                    <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
                    Class 9 • 2026
                  </span>
                  {onOpenAdmin && (
                    <button
                      onClick={onOpenAdmin}
                      title="Teacher Portal / Update Fee Status"
                      className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
                      aria-label="Teacher Fee Portal"
                    >
                      <Lock className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Students Grid */}
              <div id="class9-students-grid" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {students.map((student, index) => {
                  const initials = student.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .toUpperCase()
                    .slice(0, 2);

                  const isPaid = student.paymentStatus === 'Paid';

                  return (
                    <div
                      key={student.id || student.rollNo || index}
                      id={`student-card-${index + 1}`}
                      className="bg-white border border-slate-200 rounded-xl p-3 shadow-xs hover:border-slate-300 transition-all flex items-center justify-between gap-2.5"
                    >
                      {/* Left: Avatar and Student Info */}
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-800 flex items-center justify-center font-bold text-xs border border-slate-200 shrink-0">
                          {initials}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-semibold text-slate-400 shrink-0">
                              #{student.rollNo || index + 1}
                            </span>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900 font-['Outfit',sans-serif] truncate">
                              {student.name}
                            </h4>
                          </div>
                          <span className="text-[11px] text-slate-500 block truncate">
                            Class 9 Student
                          </span>
                        </div>
                      </div>

                      {/* Right: Live Fee Status Indicator */}
                      <div className="shrink-0">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-tight ${
                            isPaid
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                              : 'bg-rose-50 text-rose-700 border border-rose-200/80'
                          }`}
                        >
                          {isPaid ? (
                            <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                          ) : (
                            <AlertCircle className="w-3 h-3 text-rose-600 shrink-0" />
                          )}
                          <span>{isPaid ? 'Fees Paid' : 'Fees Pending'}</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Footer Note */}
              <div className="mt-4 pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-2">
                <span>Monthly Fee: <strong className="text-slate-700">₹1,500/month</strong></span>
                <span>Guidance: <strong className="text-slate-800">Javed Sir</strong></span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
