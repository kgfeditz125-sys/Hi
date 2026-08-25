import React, { useState } from 'react';
import { Phone, MapPin, Instagram, Navigation, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { CONTACT_INFO } from '../types';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    parentPhone: '',
    classGrade: 'Class 9',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.parentPhone) return;

    // Create a pre-formatted WhatsApp message for instant inquiry
    const waText = encodeURIComponent(
      `Hello Javed Sir, I would like to inquire about admissions at Rankers Academy.\n\nStudent: ${formData.studentName}\nClass: ${formData.classGrade}\nContact: ${formData.parentPhone}\nNote: ${formData.message || 'Please share admission details.'}`
    );
    
    setSubmitted(true);
    // Open WhatsApp / direct link
    window.open(`https://wa.me/919507114836?text=${waText}`, '_blank');
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-800 uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-slate-700" />
            Admissions & Location
          </div>

          <h2 id="contact-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 font-['Outfit',sans-serif]">
            Get in Touch with Rankers Academy
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Reach out directly to Javed Sir for batch timings, fee inquiries, or visit our centre in Mahisouri, Jamui.
          </p>
        </div>

        {/* 2-Column Content Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contact Info & Directions */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Contact Information Card */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Phone className="w-6 h-6 text-amber-400" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Phone Consultation & Inquiries
                  </p>
                  <p className="text-xl sm:text-2xl font-bold text-slate-950">
                    {CONTACT_INFO.phone}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2">
                    <a
                      id="call-now-button"
                      href={CONTACT_INFO.phoneTel}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-xs"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={`https://wa.me/919507114836?text=${encodeURIComponent('Hello Javed Sir, I want to inquire about admissions at Rankers Academy.')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              <hr className="border-slate-200" />

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <MapPin className="w-6 h-6 text-blue-400" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Academy Address
                  </p>
                  <p id="academy-address-text" className="text-base sm:text-lg font-semibold text-slate-900 leading-snug">
                    Gayatri Mandir, Near Dr. Amit Ranjan, Mahisouri Jamui
                  </p>
                  <div className="pt-2">
                    <a
                      id="get-directions-btn"
                      href={CONTACT_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-white border border-slate-300 text-slate-800 hover:bg-slate-100 transition-colors shadow-xs"
                    >
                      <Navigation className="w-4 h-4 text-blue-600" />
                      <span>Get Directions</span>
                    </a>
                  </div>
                </div>
              </div>

              <hr className="border-slate-200" />

              {/* Instagram Card */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Instagram className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Official Instagram
                  </p>
                  <p className="text-sm font-medium text-slate-700">
                    Follow Rankers Academy for batch announcements & student updates.
                  </p>
                  <div className="pt-2">
                    <a
                      id="instagram-social-btn"
                      href={CONTACT_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-white border border-slate-300 text-slate-800 hover:bg-slate-100 transition-colors"
                    >
                      <Instagram className="w-4 h-4 text-pink-600" />
                      <span>@rankersacademy_._</span>
                    </a>
                  </div>
                </div>
              </div>

            </div>

            {/* Guidance banner */}
            <div className="p-4 rounded-xl bg-slate-900 text-white flex items-center justify-between">
              <div>
                <p className="text-xs text-amber-300 font-semibold uppercase tracking-wider">Academic Lead</p>
                <p className="text-sm font-bold">Guided by Javed Sir</p>
              </div>
              <span className="text-xs text-slate-300 font-medium">Mahisouri Jamui</span>
            </div>

          </div>

          {/* Right Column: Inquiry Message Form */}
          <div className="lg:col-span-6">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
              
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-950 font-['Outfit',sans-serif]">
                  Send an Admission Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Fill in your details to directly send an admission query to Javed Sir.
                </p>
              </div>

              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Inquiry prepared! We have opened WhatsApp to connect with Javed Sir.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="studentName" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Student Name *
                  </label>
                  <input
                    id="studentName"
                    type="text"
                    required
                    placeholder="e.g. Priyanshu Raja"
                    value={formData.studentName}
                    onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="parentPhone" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Contact / Mobile *
                    </label>
                    <input
                      id="parentPhone"
                      type="tel"
                      required
                      placeholder="e.g. 9507114836"
                      value={formData.parentPhone}
                      onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="classGrade" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Class / Standard
                    </label>
                    <select
                      id="classGrade"
                      value={formData.classGrade}
                      onChange={(e) => setFormData({ ...formData, classGrade: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
                    >
                      <option value="Class 6">Class 6 (₹1,000/mo)</option>
                      <option value="Class 7">Class 7 (₹1,000/mo)</option>
                      <option value="Class 8">Class 8 (₹1,300/mo)</option>
                      <option value="Class 9">Class 9 (₹1,500/mo)</option>
                      <option value="Class 10">Class 10 (₹1,500/mo)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Any Specific Questions (Optional)
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    placeholder="Batch timing preferred, previous school marks, specific doubts..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
                  />
                </div>

                <button
                  id="submit-inquiry-btn"
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold bg-slate-950 text-white hover:bg-slate-800 transition-colors shadow-sm cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry to Javed Sir</span>
                </button>
              </form>

              <div className="mt-4 text-center">
                <p className="text-xs text-slate-500">
                  Or call directly at <a href={CONTACT_INFO.phoneTel} className="font-semibold text-slate-900 underline">9507114836</a>
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
