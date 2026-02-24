
import React from "react";
import Header from "../components/Header";
import EndFooter from "../components/EndFooter";

// import EndFooter from "./EndFooter";

const ComboKeyDatesAndVenue: React.FC = () => {
  const conferenceOpenings = [{ date: "January 30, 2026" }];
  const registrationDeadlines = [{ date: "February 15, 2026" }];
  const abstractDeadlines = [{ date: "July 28–30, 2026" }];
  const finalPaperDeadlines = [{ date: "February 28, 2026" }];

  const cards = [
    {
      title: "Conference Dates",
      bgColor: "#222222",
      data: abstractDeadlines,
    },
    {
      title: "Submission Deadline",
      bgColor: "#0c3e61",
      data: conferenceOpenings,
    },
    {
      title: "Notification of Acceptance",
      bgColor: "#0087b6",
      data: registrationDeadlines,
    },
    {
      title: "Final Paper Submission",
      bgColor: "#4C6DA6",
      data: finalPaperDeadlines,
    },
  ];

  return (
    <section>
      <Header />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-56 md:mt-44">
        {/* Page Header */} 
        <div className="text-center mb-12 pt-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2E376C]">
            Important Dates
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto mt-2 text-sm sm:text-base">
            Mark your calendar for the key milestones of AIMLR 2026
          </p>
        </div>

        {/* Responsive Cards Grid */}
        <style>{`
          .keydates-grid {
            display: grid !important;
            grid-template-columns: 1fr !important;
            gap: 1.5rem;
          }
          @media (min-width: 640px) {
            .keydates-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media (min-width: 1024px) {
            .keydates-grid {
              grid-template-columns: repeat(4, 1fr) !important;
            }
          }
        `}</style>

        <div className="keydates-grid max-w-full">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white shadow-xl rounded-3xl overflow-hidden"
            >
              {/* Card Header */}
              <div
                className="text-white text-center font-semibold py-4 text-sm sm:text-base"
                style={{ backgroundColor: card.bgColor }}
              >
                {card.title}
              </div>

              {/* Card Body */}
              <div className="p-6 text-center">
                {card.data.map((item, idx) => (
                  <p
                    key={idx}
                    className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-700"
                  >
                    {item.date}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <EndFooter />
      </div>

      {/* <EndFooter/> */}
    </section>
  );
};

export default ComboKeyDatesAndVenue;
