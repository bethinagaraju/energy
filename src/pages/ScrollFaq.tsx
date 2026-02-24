
import React from "react";



import Header from "../components/Header";
import FAQS from "../components/FAQS";
import EndFooter from "../components/EndFooter";

const ScrollFaq: React.FC = () => {
  return (
    <div className="font-sans bg-white min-h-screen flex flex-col">
      
      {/* Header */}
      <Header />

      {/* Main Section */}
      <section className="flex-grow py-6 px-4 sm:px-8 lg:px-16 md:mt-44 mt-52 pt-12">

        <div className="flex flex-col lg:flex-row gap-8 items-start min-h-[600px]">

          {/* LEFT SIDEBAR (Sticky on Desktop) */}
          {/* <div className="w-full lg:w-[20%] lg:sticky lg:top-28 lg:self-start p-2">
            <MobileSidebarMenu />
          </div> */}
           {/* <div className="hidden lg:block w-full lg:w-[20%] p-2 relative">
            <div className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-120px)]">
              <MobileSidebarMenu />
            </div>
          </div> */}

          {/* RIGHT CONTENT AREA (Scrolls independently) */}
          <div className="w-full flex-1 p-2 lg:pl-8 max-h-full overflow-y-auto">
            {/* Page Content */}
            {/* <CommitteePage /> */}

            {/* Add more page components here if needed */}

            <FAQS />
          </div>

        </div>

      </section>

      {/* Scroll Animation Support (Optional) */}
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

export default ScrollFaq;
