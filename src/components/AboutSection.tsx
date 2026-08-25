import React from 'react';
import { BookOpen, Target, BrainCircuit, RefreshCw, Sparkles, Compass } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const corePrinciples = [
    {
      icon: <BrainCircuit className="w-5 h-5 text-slate-900" />,
      title: "Strong Conceptual Foundation",
      description: "We focus on explaining core mathematical theorems and scientific phenomena from first principles so students grasp why things work before memorizing steps."
    },
    {
      icon: <RefreshCw className="w-5 h-5 text-slate-900" />,
      title: "Consistent Practice & Revision",
      description: "Regular homework review, weekly question drills, and structured revision ensure retention and build independent analytical speed."
    },
    {
      icon: <Target className="w-5 h-5 text-slate-900" />,
      title: "Personal Guidance & Attention",
      description: "Under the direct mentorship of Javed Sir, each student's learning pace is monitored to address specific doubts and gaps effectively."
    },
    {
      icon: <Compass className="w-5 h-5 text-slate-900" />,
      title: "Measurable Academic Improvement",
      description: "By developing disciplined daily study routines and deep subject clarity, students gain confidence and steadily improve their school and board performance."
    }
  ];

  return (
    <section id="about" className="py-16 sm:py-24 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-800 uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-slate-700" />
            About Rankers Academy
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 font-['Outfit',sans-serif]">
            Dedicated Academic Guidance in Mahisouri, Jamui
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed pt-1">
            Rankers Academy is founded on a straightforward educational philosophy: academic excellence is achieved through strong conceptual foundations, continuous practice, and genuine individual attention.
          </p>
        </div>

        {/* Narrative Box */}
        <div className="mt-12 max-w-4xl mx-auto bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 text-slate-700 leading-relaxed space-y-4">
          <p className="text-base sm:text-lg text-slate-800 font-medium">
            Under the direct guidance of Javed Sir, Rankers Academy helps students develop strong academic foundations, understand concepts clearly, practise consistently, and improve academically.
          </p>
          <p className="text-sm sm:text-base text-slate-600">
            We believe that every student has the potential to excel when given the right structured environment and timely feedback. Rather than superficial rote learning, our curriculum emphasizes clarity in Science and Mathematics for Classes 6 through 10.
          </p>
        </div>

        {/* 4 Core Principles Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {corePrinciples.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl border border-slate-200/90 shadow-xs hover:border-slate-300 transition-colors flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center border border-slate-200">
                  {item.icon}
                </div>
                <h3 className="text-base font-bold text-slate-900 font-['Outfit',sans-serif]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
