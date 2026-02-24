
import React from "react";

import Header from "../components/Header";
import VenueTravelPage from "./VenueTravelPage";
import EndFooter from "../components/EndFooter";


const ScrollVenuePage: React.FC = () => {
  return (
    <div className="font-sans bg-white min-h-screen flex flex-col">

      <Header />

      {/* Main Section */}
      <section className="flex-grow py-6 px-4 sm:px-8 lg:px-16">

        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* LEFT SIDEBAR */}
          {/* <div className="hidden lg:block w-full lg:w-[20%] p-2 relative">
            <div className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-120px)]">
              <MobileSidebarMenu />
            </div>
          </div> */}

          {/* RIGHT CONTENT */}
          <div className="w-full flex-1 p-2 lg:pl-8">
            <VenueTravelPage />
          </div>

        </div>
      </section>

      <EndFooter />


    </div>
  );
};

export default ScrollVenuePage;
