
import React from "react";

import ScientificSession from "../components/ScientificSession";
import Header from "../components/Header";
import SessionTypesSection from "../components/SessionTypesSection";
import EndFooter from "../components/EndFooter";


const ScrollbarPage: React.FC = () => {
  return (
    <div className="font-sans bg-white min-h-screen flex flex-col">
      
      {/* Header */}
      <Header />

      {/* Main Section Layout */}
      <section className="flex-grow py-6 px-4 sm:px-8 lg:px-16">
        
        <div className="flex flex-col lg:flex-row gap-8 items-start min-h-[600px]">



          {/* RIGHT CONTENT (Scrollable Area) */}
          <div className="w-full flex-1 p-2 lg:pl-8 max-h-full overflow-y-auto">
            {/* Switchable Pages (only one active) */}
            <ScientificSession/>

          </div>

        <div className="flex justify-center items-center w-full">
          <SessionTypesSection />
        </div>
          
        </div>
      </section>

      {/* Optional Scrolling Animation Support */}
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

      {/* Footer */}
      <EndFooter />
    </div>
  );
};

export default ScrollbarPage;
