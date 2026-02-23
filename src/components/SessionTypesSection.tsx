
import React from "react";
import { Mic2, FileText, Zap, Wrench, Users, Trophy } from "lucide-react";

const SessionTypesSection: React.FC = () => {
  const sessionTypes = [
    { name: "Keynote Talks", icon: Mic2 },
    { name: "Technical Papers", icon: FileText },
    { name: "Poster Sessions", icon: Zap },
    { name: "Hands-on Workshops", icon: Wrench },
    { name: "Panel Discussions", icon: Users },
    { name: "Student Challenges", icon: Trophy },
  ];

  return (
    <section className="py-4 px-6 lg:px-20 bg-white pt-2 mt-0">
      <style>{`
        .session-types-grid {
          display: grid !important;
          grid-template-columns: 1fr !important;
          gap: 1.5rem;
        }
        @media (min-width: 640px) {
          .session-types-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (min-width: 768px) {
          .session-types-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
      `}</style>
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">
          Explore <span className="text-indigo-600">Session Types</span>
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mt-4 leading-relaxed">
          Each session is designed to foster learning, exchange perspectives,
          and create a high-value conference experience.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-4xl mx-auto session-types-grid gap-6">
        {sessionTypes.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="flex items-center gap-4 p-5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 transition-all duration-300 shadow-sm"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                {item.name}
              </h3>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default SessionTypesSection;
