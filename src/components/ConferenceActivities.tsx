
// import React from "react";
// import { 
//   BookOpen, 
//   Users, 
//   Presentation, 
//   Brain, 
//   MessageSquare, 
//   Handshake, 
//   Info 
// } from "lucide-react";

// const ConferenceActivities = () => {
//   const activities = [
//     {
//       title: "Technical Sessions",
//       icon: Brain,
//       description: "Peer-reviewed oral presentations covering theoretical advances, applied research, and emerging innovations in AI, ML, and Robotics."
//     },
//     {
//       title: "Poster Sessions",
//       icon: Presentation,
//       description: "Dedicated poster sessions showcasing ongoing research, early-stage studies, and practical implementations, with interactive discussions between authors and attendees."
//     },
//     {
//       title: "Workshops",
//       icon: Users,
//       description: "Interactive sessions focused on emerging tools, methodologies, and real-world applications, led by academic and industry professionals."
//     },
//     {
//       title: "Tutorials",
//       icon: BookOpen,
//       description: "Educational sessions designed to provide structured overviews of core and advanced topics for participants from diverse technical backgrounds."
//     },
//     {
//       title: "Panel Discussions",
//       icon: MessageSquare,
//       description: "Expert-led discussions addressing current challenges, future directions, and interdisciplinary perspectives in intelligent systems and robotics."
//     },
//     {
//       title: "Networking & Social Activities",
//       icon: Handshake,
//       description: "Opportunities for informal interaction, collaboration, and professional networking among researchers, students, and industry participants."
//     }
//   ];

//   return (
//     <section id="activities" className="space-y-6">
      
//       {/* Header Section */}
//       <div>
//         <h2 className="text-3xl font-bold text-gray-900 mb-3">
//           Conference Sessions & Activities 
//         </h2>
//         <p className="text-gray-600 leading-relaxed">
//           The conference will feature a diverse range of technical sessions and interactive activities designed to encourage knowledge exchange, discussion, and collaboration across Artificial Intelligence, Machine Learning, and Robotics.
//         </p>
//       </div>

//       {/* Activities Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {activities.map((item, index) => (
//           <div 
//             key={index} 
//             className="border border-gray-200 p-6 bg-white hover:shadow-md transition-shadow duration-300"
//           >
//             <div className="flex items-start gap-4">
//               <div className="p-3 bg-blue-50 rounded-lg shrink-0">
//                 <item.icon className="w-6 h-6 text-blue-700" />
//               </div>
//               <div>
//                 <h3 className="text-lg font-semibold text-gray-900 mb-2">
//                   {item.title}
//                 </h3>
//                 <p className="text-sm text-gray-600 leading-relaxed">
//                   {item.description}
//                 </p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Important Note */}
//       <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg flex gap-3 items-start">
//         <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
//         <div>
//           <h4 className="font-semibold text-amber-800 text-sm">IMPORTANT</h4>
//           <p className="text-sm text-amber-700 mt-1">
//             Session topics, formats, and schedules will be updated as submissions are reviewed and the program develops.
//           </p>
//         </div>
//       </div>

//     </section>
//   );
// };

// export default ConferenceActivities;


import React from "react";
import {
  BookOpen,
  Users,
  Presentation,
  Brain,
  MessageSquare,
  Handshake,
  Info,
} from "lucide-react";

const ConferenceActivities = () => {
  const activities = [
    {
      title: "Technical Sessions",
      icon: Brain,
      description:
        "Peer-reviewed oral presentations covering theoretical advances, applied research, and emerging innovations in AI, ML, and Robotics.",
    },
    {
      title: "Poster Sessions",
      icon: Presentation,
      description:
        "Dedicated poster sessions showcasing ongoing research, early-stage studies, and practical implementations, with interactive discussions between authors and attendees.",
    },
    {
      title: "Workshops",
      icon: Users,
      description:
        "Interactive sessions focused on emerging tools, methodologies, and real-world applications, led by academic and industry professionals.",
    },
    {
      title: "Tutorials",
      icon: BookOpen,
      description:
        "Educational sessions designed to provide structured overviews of core and advanced topics for participants from diverse technical backgrounds.",
    },
    {
      title: "Panel Discussions",
      icon: MessageSquare,
      description:
        "Expert-led discussions addressing current challenges, future directions, and interdisciplinary perspectives in intelligent systems and robotics.",
    },
    {
      title: "Networking & Social Activities",
      icon: Handshake,
      description:
        "Opportunities for informal interaction, collaboration, and professional networking among researchers, students, and industry participants.",
    },
  ];

  return (
    <section id="activities" style={{ padding: "1.5rem 0", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* Header Section */}
      <div>
        <h2
          style={{
            fontSize: "1.875rem",
            fontWeight: 700,
            color: "#111827",
            marginBottom: "0.75rem",
          }}
        >
          Conference Sessions & Activities
        </h2>
        <p
          style={{
            color: "#4B5563",
            lineHeight: "1.625",
            fontSize: "1rem",
          }}
        >
          The conference will feature a diverse range of technical sessions and interactive activities designed to encourage knowledge exchange, discussion, and collaboration across Artificial Intelligence, Machine Learning, and Robotics.
        </p>
      </div>

      {/* Activities Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "1.5rem",
          // Responsive grid – you can adjust breakpoints with media queries below
        }}
      >
        {activities.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              style={{
                border: "1px solid #E5E7EB",
                padding: "1.5rem",
                backgroundColor: "#ffffff",
                borderRadius: "0.5rem",
                boxShadow: "0 1px 2px 0 rgba(0,0,0,0.05)",
                transition: "box-shadow 0.3s ease",
                ':hover': {
                  boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)",
                },
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                <div
                  style={{
                    padding: "0.75rem",
                    backgroundColor: "#EFF6FF",
                    borderRadius: "0.5rem",
                    flexShrink: 0,
                  }}
                >
                  <Icon style={{ width: "1.5rem", height: "1.5rem", color: "#1D4ED8" }} />
                </div>

                <div>
                  <h3
                    style={{
                      fontSize: "1.125rem",
                      fontWeight: 600,
                      color: "#111827",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "#4B5563",
                      lineHeight: "1.625",
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Important Note */}
      <div
        style={{
          backgroundColor: "#FFFBEB",
          borderLeft: "4px solid #F59E0B",
          padding: "1rem",
          borderRadius: "0 0.5rem 0.5rem 0",
          display: "flex",
          gap: "0.75rem",
          alignItems: "flex-start",
        }}
      >
        <Info style={{ width: "1.25rem", height: "1.25rem", color: "#D97706", flexShrink: 0, marginTop: "0.125rem" }} />
        <div>
          <h4
            style={{
              fontWeight: 600,
              color: "#92400E",
              fontSize: "0.875rem",
            }}
          >
            IMPORTANT
          </h4>
          <p
            style={{
              fontSize: "0.875rem",
              color: "#B45309",
              marginTop: "0.25rem",
            }}
          >
            Session topics, formats, and schedules will be updated as submissions are reviewed and the program develops.
          </p>
        </div>
      </div>

      {/* Responsive styles – add this <style> block in your component or global CSS */}
      <style jsx>{`
        @media (min-width: 640px) {
          section > div:nth-child(2) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (min-width: 1024px) {
          section > div:nth-child(2) {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
      `}</style>
    </section>
  );
};

export default ConferenceActivities;