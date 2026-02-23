
// // // import React from 'react';
// // // import { Link } from 'react-router-dom';

// // // const ScientificSession: React.FC = () => {



// // //   const sessions = [
// // //   // --- Responsible & Applied AI ---
// // //   "Responsible & Ethical Artificial Intelligence",
// // //   "Explainable AI (XAI) for Real-World Applications",
// // //   "AI in Smart Cities and Urban Development",
// // //   "AI for Healthcare, Diagnosis & Medical Imaging",
// // //   "AI in Education and Personalized Learning",
// // //   "Generative AI and Large Language Models (LLMs)",
// // //   "AI for Cybersecurity and Fraud Detection",
// // //   "AI in Finance, Banking & FinTech",
// // //   "Human-Centered AI and Trustworthy Systems",

// // //   // --- Machine Learning & Data Science ---
// // //   "Deep Learning Architectures & Optimization",
// // //   "Reinforcement Learning and Decision Making",
// // //   "Transfer Learning & Few-Shot Learning",
// // //   "Natural Language Processing (NLP) Applications",
// // //   "Computer Vision & Image Recognition",
// // //   "Time-Series Forecasting and Predictive Analytics",
// // //   "AutoML and Model Optimization Techniques",
// // //   "Federated Learning & Privacy-Preserving ML",
// // //   "ML in Big Data and Cloud Computing",

// // //   // --- Robotics & Autonomous Systems ---
// // //   "Autonomous Robots and Intelligent Systems",
// // //   "Human-Robot Interaction (HRI)",
// // //   "AI-Driven Robotics for Industrial Automation",
// // //   "Service Robots in Healthcare and Hospitality",
// // //   "Robotics in Agriculture and Smart Farming",
// // //   "Swarm Robotics and Multi-Robot Systems",
// // //   "Robotics Vision, Navigation & Control",
// // //   "Soft Robotics and Bio-Inspired Robots",
// // //   "Ethical, Safety & Social Impact of Robotics",
// // //   "Robot Motion Planning and Control",
// // //   "AI-Powered Drones and Autonomous Vehicles",
// // //   "Underwater and Space Robotics"
// // // ];


// // //   return (
// // //     <div className="w-full">

// // //       <h1 className='text-center text-4xl font-semibold mb-8 text-[#2e376c]'>AIMLR 2026 CONFERENCE TOPICS</h1>

// // //       {/* SESSION GRID */}
// // //       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
// // //         {sessions.map((session, index) => (
// // //           <div
// // //             key={index}
// // //             className="
// // //               bg-[#3a4c83]
// // //               text-white
// // //               text-sm
// // //               font-medium
// // //               px-6
// // //               py-4
              
// // //               shadow-sm
// // //               cursor-pointer
// // //               transition-all
// // //               duration-300
// // //               hover:bg-[#2e376c]
// // //               hover:shadow-md
// // //               flex items-center
// // //               w-full
// // //             "
// // //           >
// // //             <span>{session}</span>
// // //           </div>
// // //         ))}
// // //       </div>

// // //       {/* BUTTON SECTION - MATCHING CARD SIZE */}
// // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
// // //         <div className="flex justify-center">
// // //           <Link to="/register"
// // //             style={{ backgroundImage: 'linear-gradient(90deg, rgb(0, 72, 139) 0%, rgb(15, 133, 255) 100%)' }}
// // //             className="
// // //               text-white
// // //               text-sm
// // //               font-semibold
// // //               px-24
// // //               py-4
// // //               shadow-sm
// // //               cursor-pointer
// // //               transition-all
// // //               duration-300
// // //               hover:bg-[#2e376c]
// // //               hover:shadow-md
// // //               text-center
// // //             "
// // //           >
// // //             Registration
// // //           </Link>
// // //         </div>
// // //         <div className="flex justify-center">
// // //           <Link to="/AbstractSubmission"
// // //             style={{ backgroundImage: 'linear-gradient(90deg, rgb(0, 47, 48) 0%, rgb(0, 0, 48) 100%)' }}
// // //             className="
// // //               text-white
// // //               text-sm
// // //               font-semibold
// // //               px-20
// // //               py-4
// // //               shadow-sm
// // //               cursor-pointer
// // //               transition-all
// // //               duration-300
// // //               hover:bg-[#2e376c]
// // //               hover:shadow-md
// // //               text-center
// // //             "
// // //           >
// // //             Abstract Submission
// // //           </Link>
// // //         </div>

// // //       </div>

// // //     </div>
// // //   );
// // // };

// // // export default ScientificSession;


// // import React from "react";
// // import { Link } from "react-router-dom";

// // const ScientificSession: React.FC = () => {
// //   const sessions = [
// //     "Responsible & Ethical Artificial Intelligence",
// //     "Explainable AI (XAI) for Real-World Applications",
// //     "AI in Smart Cities and Urban Development",
// //     "AI for Healthcare, Diagnosis & Medical Imaging",
// //     "AI in Education and Personalized Learning",
// //     "Generative AI and Large Language Models (LLMs)",
// //     "AI for Cybersecurity and Fraud Detection",
// //     "AI in Finance, Banking & FinTech",
// //     "Human-Centered AI and Trustworthy Systems"
// //   ];

// //   return (
// //     <section className="bg-[#e6e6e6] py-16">
// //       <div className="max-w-[1200px] mx-auto px-6">

// //         {/* TITLE */}
// //         <h1 className="text-center text-[40px] font-semibold text-[#2e376c] mb-12 tracking-wide">
// //           AIMLR 2026 CONFERENCE TOPICS
// //         </h1>

// //         {/* GRID */}
// //         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
// //           {sessions.map((session, index) => (
// //             <div
// //               key={index}
// //               className="
// //                 bg-[#3f4f85]
// //                 text-white
// //                 font-semibold
// //                 text-[16px]
// //                 px-8
// //                 h-[80px]
// //                 flex items-center justify-center
// //                 text-center
// //                 shadow
// //                 transition
// //                 duration-300
// //                 hover:bg-[#2e376c]
// //                 hover:shadow-lg
// //                 cursor-pointer
// //               "
// //             >
// //               {session}
// //             </div>
// //           ))}
// //         </div>

// //         {/* BUTTONS */}
// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //           <Link
// //             to="/register"
// //             className="
// //               h-[80px]
// //               flex items-center justify-center
// //               text-white
// //               font-semibold
// //               text-[16px]
// //               shadow
// //               transition
// //               duration-300
// //               hover:shadow-lg
// //             "
// //             style={{
// //               backgroundImage:
// //                 "linear-gradient(90deg, rgb(0,72,139) 0%, rgb(15,133,255) 100%)"
// //             }}
// //           >
// //             Registration
// //           </Link>

// //           <Link
// //             to="/AbstractSubmission"
// //             className="
// //               h-[80px]
// //               flex items-center justify-center
// //               text-white
// //               font-semibold
// //               text-[16px]
// //               shadow
// //               transition
// //               duration-300
// //               hover:shadow-lg
// //             "
// //             style={{
// //               backgroundImage:
// //                 "linear-gradient(90deg, rgb(0,47,48) 0%, rgb(0,0,48) 100%)"
// //             }}
// //           >
// //             Abstract Submission
// //           </Link>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default ScientificSession;




// import React from 'react';
// import { Link } from 'react-router-dom';

// const ScientificSession: React.FC = () => {


//   const sessions = [
//   // --- Responsible & Applied AI ---
//   "Responsible & Ethical Artificial Intelligence",
//   "Explainable AI (XAI) for Real-World Applications",
//   "AI in Smart Cities and Urban Development",
//   "AI for Healthcare, Diagnosis & Medical Imaging",
//   "AI in Education and Personalized Learning",
//   "Generative AI and Large Language Models (LLMs)",
//   "AI for Cybersecurity and Fraud Detection",
//   "AI in Finance, Banking & FinTech",
//   "Human-Centered AI and Trustworthy Systems",

//   // --- Machine Learning & Data Science ---
//   "Deep Learning Architectures & Optimization",
//   "Reinforcement Learning and Decision Making",
//   "Transfer Learning & Few-Shot Learning",
//   "Natural Language Processing (NLP) Applications",
//   "Computer Vision & Image Recognition",
//   "Time-Series Forecasting and Predictive Analytics",
//   "AutoML and Model Optimization Techniques",
//   "Federated Learning & Privacy-Preserving ML",
//   "ML in Big Data and Cloud Computing",

//   // --- Robotics & Autonomous Systems ---
//   "Autonomous Robots and Intelligent Systems",
//   "Human-Robot Interaction (HRI)",
//   "AI-Driven Robotics for Industrial Automation",
//   "Service Robots in Healthcare and Hospitality",
//   "Robotics in Agriculture and Smart Farming",
//   "Swarm Robotics and Multi-Robot Systems",
//   "Robotics Vision, Navigation & Control",
//   "Soft Robotics and Bio-Inspired Robots",
//   "Ethical, Safety & Social Impact of Robotics",
//   "Robot Motion Planning and Control",
//   "AI-Powered Drones and Autonomous Vehicles",
//   "Underwater and Space Robotics"
// ];


//   return (
//     <div className="w-full">

//       <h1 className='text-center text-4xl font-semibold mb-8 text-[#2e376c]'>AIMLR 2026 CONFERENCE TOPICS</h1>

//       {/* SESSION GRID */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
//         {sessions.map((session, index) => (
//           <div
//             key={index}
//             className="
//               bg-[#3a4c83]
//               text-white
//               text-sm
//               font-medium
//               px-6
//               py-4
              
//               shadow-sm
//               cursor-pointer
//               transition-all
//               duration-300
//               hover:bg-[#2e376c]
//               hover:shadow-md
//               flex items-center
//               w-full
//             "
//           >
//             <span>{session}</span>
//           </div>
//         ))}
//       </div>

//       {/* BUTTON SECTION - MATCHING CARD SIZE */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
//         <div className="flex justify-center">
//           <Link to="/register"
//             style={{ backgroundImage: 'linear-gradient(90deg, rgb(0, 72, 139) 0%, rgb(15, 133, 255) 100%)' }}
//             className="
//               text-white
//               text-sm
//               font-semibold
//               px-24
//               py-4
//               shadow-sm
//               cursor-pointer
//               transition-all
//               duration-300
//               hover:bg-[#2e376c]
//               hover:shadow-md
//               text-center
//             "
//           >
//             Registration
//           </Link>
//         </div>
//         <div className="flex justify-center">
//           <Link to="/AbstractSubmission"
//             style={{ backgroundImage: 'linear-gradient(90deg, rgb(0, 47, 48) 0%, rgb(0, 0, 48) 100%)' }}
//             className="
//               text-white
//               text-sm
//               font-semibold
//               px-20
//               py-4
//               shadow-sm
//               cursor-pointer
//               transition-all
//               duration-300
//               hover:bg-[#2e376c]
//               hover:shadow-md
//               text-center
//             "
//           >
//             Abstract Submission
//           </Link>
//         </div>

//       </div>

//     </div>
//   );
// };

// export default ScientificSession;



import React from "react";
import { Link } from "react-router-dom";

const ScientificSession: React.FC = () => {
  const sessions = [
    // Responsible & Applied AI
    "Responsible & Ethical Artificial Intelligence",
    "Explainable AI (XAI) for Real-World Applications",
    "AI in Smart Cities and Urban Development",
    "AI for Healthcare, Diagnosis & Medical Imaging",
    "AI in Education and Personalized Learning",
    "Generative AI and Large Language Models (LLMs)",
    "AI for Cybersecurity and Fraud Detection",
    "AI in Finance, Banking & FinTech",
    "Human-Centered AI and Trustworthy Systems",

    // Machine Learning & Data Science
    "Deep Learning Architectures & Optimization",
    "Reinforcement Learning and Decision Making",
    "Transfer Learning & Few-Shot Learning",
    "Natural Language Processing (NLP) Applications",
    "Computer Vision & Image Recognition",
    "Time-Series Forecasting and Predictive Analytics",
    "AutoML and Model Optimization Techniques",
    "Federated Learning & Privacy-Preserving ML",
    "ML in Big Data and Cloud Computing",

    // Robotics & Autonomous Systems
    "Autonomous Robots and Intelligent Systems",
    "Human-Robot Interaction (HRI)",
    "AI-Driven Robotics for Industrial Automation",
    "Service Robots in Healthcare and Hospitality",
    "Robotics in Agriculture and Smart Farming",
    "Swarm Robotics and Multi-Robot Systems",
    "Robotics Vision, Navigation & Control",
    "Soft Robotics and Bio-Inspired Robots",
    "Ethical, Safety & Social Impact of Robotics",
    "Robot Motion Planning and Control",
    "AI-Powered Drones and Autonomous Vehicles",
    "Underwater and Space Robotics"
  ];

  return (
    <section className="py-16">
      <style>
        {`
          .scientific-session-grid {
            display: grid !important;
            grid-template-columns: 1fr !important;
            gap: 1.5rem;
          }
          @media (min-width: 640px) {
            .scientific-session-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media (min-width: 768px) {
            .scientific-session-grid {
              grid-template-columns: repeat(3, 1fr) !important;
            }
          }
          /* Buttons: mobile 1 column, md+ 2 columns - higher specificity to override vendor CSS */
          .ss-buttons {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.5rem;
            align-items: stretch;
          }
          @media (min-width: 768px) {
            .ss-buttons {
              grid-template-columns: repeat(2, 1fr);
            }
          }
        `}
      </style>
      <div className="max-w-[1200px] mx-auto px-6">

        {/* TITLE */}
        <h1 className="text-center mt-4 text-[40px] font-semibold text-gray-800 mb-12 pt-20 md:pt-0">
          AIMLR 2026 CONFERENCE TOPICS
        </h1>

        {/* TOPICS GRID */}
        <div className="scientific-session-grid gap-6 mb-12">
          {sessions.map((session, index) => (
            <div
              key={index}
              style={{background: "linear-gradient(135deg, #254587, #254687e2, #254687a2)"}}
              className="
                bg-[#0d47a1]
                text-white
                font-semibold
                text-[16px]
                h-[60px]
                px-2
                flex items-center justify-center
                text-center
                shadow
                transition
                duration-300
                hover:bg-[#70a441]
                hover:shadow-lg
                cursor-pointer
              "
            >
              {session}
            </div>
          ))}
        </div>

        {/* BUTTONS */}
        <div className="ss-buttons">
          <Link
            to="/register"
            className="
              h-[60px]
              flex items-center justify-center
              text-white
              font-semibold
              text-[18px]
              shadow
              transition
              duration-300
            "
            style={{
              backgroundColor: "#70A441",
              background: "linear-gradient(135deg, #70a441, #5e8c38, #8bc34a);"
            }}
          >
            Registration
          </Link>

          <Link
            to="/AbstractSubmission"
            className="
              h-[60px]
              flex items-center justify-center
              text-white
              font-semibold
              text-[18px]
              shadow
              transition
              duration-300
              hover:shadow-lg
            "
            style={{
              backgroundColor: "#ff6820",
              background: "linear-gradient(90deg, #ff6820, #ff44008e, #ff8c00b7);"

            }}
          >
            Abstract Submission
          </Link>
        </div>




      </div>
    </section>
  );
};

export default ScientificSession;