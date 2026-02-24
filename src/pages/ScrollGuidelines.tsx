
import React from "react";



import Header from "../components/Header";
import ConferenceGuidelines from "../components/ConferenceGuidelines";
import EndFooter from "../components/EndFooter";


const ScrollGuidelines: React.FC = () => {
  return (
    <div className="font-sans bg-white min-h-screen flex flex-col">
      
      <Header />

      {/* Main Section */}
      <section className="flex-grow py-6 px-4 sm:px-8 lg:px-16">

        <div className="flex flex-col lg:flex-row gap-8 items-start min-h-[600px]">



          {/* RIGHT CONTENT - Scrollable */}
          <div className="w-full flex-1 p-2 lg:pl-8 max-h-full overflow-y-auto">
            <ConferenceGuidelines />
          </div>

        </div>
      </section>
      <EndFooter />

      {/* Marquee Animation (kept if needed) */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* <EndFooter /> */}
    </div>
  );
};

export default ScrollGuidelines;
