import React from 'react';
import { Lightbulb, UserCheck, Award, Repeat, HeartHandshake, CheckCircle2 } from 'lucide-react';

export const WhyChooseSection: React.FC = () => {
  const highlights = [
    {
      id: 'concept-focused',
      icon: <Lightbulb className="w-6 h-6 text-amber-500" />,
      title: 'Concept-focused learning',
      description: 'Lectures prioritize in-depth theoretical understanding and logic rather than mechanical memorization of textbook solutions.'
    },
    {
      id: 'personal-attention',
      icon: <UserCheck className="w-6 h-6 text-blue-500" />,
      title: 'Personal attention',
      description: 'Maintained batch sizes ensure that Javed Sir tracks each student’s individual progress and clears doubts without hesitation.'
    },
    {
      id: 'strong-foundation',
      icon: <Award className="w-6 h-6 text-emerald-500" />,
      title: 'Strong academic foundation',
      description: 'Rigorous preparation in Mathematics and Sciences designed to prepare students seamlessly for high school and future competitive exams.'
    },
    {
      id: 'regular-practice',
      icon: <Repeat className="w-6 h-6 text-purple-500" />,
      title: 'Regular practice and revision',
      description: 'Structured problem sets, regular chapter tests, and scheduled revision sessions to solidify retention and problem-solving speed.'
    },
    {
      id: 'supportive-environment',
      icon: <HeartHandshake className="w-6 h-6 text-rose-500" />,
      title: 'Supportive learning environment',
      description: 'A disciplined, encouraging atmosphere where students feel comfortable asking questions and developing healthy academic curiosity.'
    }
  ];

  return (
    <section id="why-us" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-200 text-slate-800 uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5 text-slate-700" />
            Our Academic Pillars
          </div>

          <h2 id="why-choose-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 font-['Outfit',sans-serif]">
            Why Choose Rankers Academy
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            What makes our coaching approach distinct and effective for students in Jamui.
          </p>
        </div>

        {/* 5 Highlights Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item, index) => (
            <div
              key={item.id}
              id={`why-card-${index + 1}`}
              className={`bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 shadow-xs hover:shadow-sm hover:border-slate-300 transition-all ${
                index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-5">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-['Outfit',sans-serif] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
