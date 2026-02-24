
import React from "react";
// import MobileSidebarMenu from "../components/MobileSidebarMenu";
import ProgramSchedulePage from "./ProgramSchedulePage";
import Header from "../components/Header";
import EndFooter from "../components/EndFooter";


const ScrollSchedule: React.FC = () => {
  return (
    <div className="font-sans bg-white min-h-screen flex flex-col">
      <Header />

      <section className="py-6 px-4 sm:px-8 lg:px-16">
        <div className="flex flex-col lg:flex-row gap-8 items-start relative">
          
                  {/* <div className="hidden lg:block w-full lg:w-[20%] p-2 relative">
            <div className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-120px)]">
              <MobileSidebarMenu />
            </div>
          </div> */}

          {/* Main content */}
          <div className="w-full flex-1 p-2 lg:pl-8">
            <ProgramSchedulePage />
          </div>
        </div>
      </section>

      {/* Footer smoothly at bottom */}
      <EndFooter />
    </div>
  );
};

export default ScrollSchedule;
