// // import React from "react";
// // import { 
// //   FileText, 
// //   Users, 
// //   Upload, 
// //   Target, 
// //   Presentation, 
// //   CheckCircle, 
// //   Award, 
// //   ChevronRight,
// //   ArrowRight
// // } from "lucide-react";
// // import { Link } from "react-router-dom";

// // const CallForPapers: React.FC = () => {
// //   return (
// //     <div className="max-w-5xl mx-auto px-6 py-12 font-sans text-gray-800">

// //       {/* Page Header */}
// //       <div className="mb-12 border-b-2 border-[#304278] pb-4">
// //         <h1 className="text-3xl md:text-4xl font-bold text-blue-900">
// //           CALL FOR PAPERS – AIMLR 2026
// //         </h1>
// //         <p className="mt-2 text-gray-500 text-lg">
// //           Submit your research and join the global conversation on AI, ML and Robotics.
// //         </p>
// //       </div>

// //       {/* About the Call */}
// //       <div className="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
// //         <div className="flex items-center gap-3 mb-4">
// //           <FileText className="w-6 h-6 text-blue-900" />
// //           <h3 className="text-2xl font-bold text-gray-900">About the Call</h3>
// //         </div>
// //         <p className="text-gray-700 leading-relaxed">
// //           AI, ML & Robotics Conference 2026 invites full-length research papers that present original research contributions, innovative methodologies, or significant applications in the fields of Artificial Intelligence, Machine Learning, and Robotics.
// //         </p>
// //       </div>

// //       <div className="grid gap-4">

// //         {/* Who Should Submit? */}
// //         <section>
// //           <div className="flex items-center gap-3">
// //             <div className="p-2 rounded-lg text-blue-900">
// //               <Users className="w-6 h-6" />
// //             </div>
// //             <h3 className="text-2xl font-bold text-gray-900">Who Should Submit?</h3>
// //           </div>
// //           <ul className="space-y-1 ml-2 md:ml-12">
// //             {[
// //               "Professors & Senior Researchers",
// //               "Research Scientists",
// //               "Industry Researchers",
// //               "Academicians with completed research work"
// //             ].map((item, idx) => (
// //               <li key={idx} className="flex items-start gap-3">
// //                 <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
// //                 <span className="leading-relaxed text-gray-700">{item}</span>
// //               </li>
// //             ))}
// //           </ul>
// //         </section>

// //         <hr className="border-gray-100" />

// //         {/* Paper Guidelines */}
// //         <section>
// //           <div className="flex items-center gap-3">
// //             <div className="p-2 rounded-lg text-blue-900">
// //               <Upload className="w-6 h-6" />
// //             </div>
// //             <h3 className="text-2xl font-bold text-gray-900">Paper Guidelines</h3>
// //           </div>
// //           <ul className="space-y-1 ml-2 md:ml-12">
// //             {[
// //               "Length: 6–10 pages",
// //               "Original, unpublished work",
// //               "Clear methodology and results"
// //             ].map((item, idx) => (
// //               <li key={idx} className="flex items-start gap-3">
// //                 <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
// //                 <span className="leading-relaxed text-gray-700">{item}</span>
// //               </li>
// //             ))}
// //           </ul>
// //         </section>

// //         <hr className="border-gray-100" />

// //         {/* Topics Covered */}
// //         {/* <section>
// //           <div className="flex items-center gap-3">
// //             <div className="p-2 rounded-lg text-blue-900">
// //               <Target className="w-6 h-6" />
// //             </div>
// //             <h3 className="text-2xl font-bold text-gray-900">Topics Covered</h3>
// //           </div>
// //           <p className="text-gray-600 mb-4 ml-2 md:ml-12">(All topics listed under Call for Abstracts apply)</p>
// //         </section> */}

// //                 <section>
// //           <div className="flex items-center gap-3">
// //             <div className="p-2 rounded-lg text-blue-900">
// //               <Target className="w-6 h-6" />
// //             </div>
// //             <h3 className="text-2xl font-bold text-gray-900">Topics of Interest</h3>
// //           </div>
          
// //           <ul className="space-y-1 ml-2 md:ml-12">
// //             {[
// //               "Artificial Intelligence",
// //               "Machine Learning & Deep Learning",
// //               "Robotics & Autonomous Systems",
// //               "Generative AI",
// //               "AI in Healthcare",
// //               "Computer Vision & NLP",
// //               "Human–Robot Interaction",
// //               "Smart Systems & IoT"
// //             ].map((item, idx) => (
// //               <li key={idx} className="flex items-start gap-3">
// //                 <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
// //                 <span className="leading-relaxed text-gray-700">{item}</span>
// //               </li>
// //             ))}
// //             <li className="flex items-start gap-3">
// //               <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
// //               <Link
// //                 to="/sessions"
// //                 className="leading-relaxed text-blue-600 hover:text-blue-800 underline"
// //                 title="View more topics for AIMLR 2026 Conference"
// //                 aria-label="View more topics for AIMLR 2026 Conference"
// //               >
// //                 more topics
// //               </Link>
// //             </li>
// //           </ul>



          
          
// //         </section>

// //         <hr className="border-gray-100" />

// //         {/* Review Process */}
// //         <section>
// //           <div className="flex items-center gap-3">
// //             <div className="p-2 rounded-lg text-blue-900">
// //               <CheckCircle className="w-6 h-6" />
// //             </div>
// //             <h3 className="text-2xl font-bold text-gray-900">Review Process</h3>
// //           </div>
// //           <p className="leading-relaxed text-gray-700 ml-2 md:ml-12">
// //             Submitted papers will undergo a peer-review process to ensure academic quality and relevance.
// //           </p>
// //         </section>

// //         <hr className="border-gray-100" />

// //         {/* Presentation Options */}
// //         <section>
// //           <div className="flex items-center gap-3">
// //             <div className="p-2 rounded-lg text-blue-900">
// //               <Presentation className="w-6 h-6" />
// //             </div>
// //             <h3 className="text-2xl font-bold text-gray-900">Presentation Options</h3>
// //           </div>
// //           <ul className="space-y-1 ml-2 md:ml-12">
// //             {[
// //               "Oral Presentation (In-Person or Virtual)"
// //             ].map((item, idx) => (
// //               <li key={idx} className="flex items-start gap-3">
// //                 <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
// //                 <span className="leading-relaxed text-gray-700">{item}</span>
// //               </li>
// //             ))}
// //           </ul>
// //         </section>

// //         <hr className="border-gray-100" />

// //         {/* Benefits */}
// //         <section>
// //           <div className="flex items-center gap-3">
// //             <div className="p-2 rounded-lg text-blue-900">
// //               <Award className="w-6 h-6" />
// //             </div>
// //             <h3 className="text-2xl font-bold text-gray-900">Benefits</h3>
// //           </div>
// //           <ul className="space-y-1 ml-2 md:ml-12">
// //             {[
// //               "Publication in conference proceedings",
// //               "Certificate of Presentation",
// //               "Global academic visibility",
// //               "Professional networking"
// //             ].map((item, idx) => (
// //               <li key={idx} className="flex items-start gap-3">
// //                 <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
// //                 <span className="leading-relaxed text-gray-700">{item}</span>
// //               </li>
// //             ))}
// //           </ul>
// //         </section>

// //       </div>

// //       {/* Buttons */}
// //       <div className="flex flex-col sm:flex-row gap-4 mt-16 border-t pt-8">
        
// //         <Link
// //           to="/register"
// //           className="flex items-center justify-center gap-2 px-8 py-3 bg-[#304278] text-white font-semibold rounded hover:bg-[#304278] transition-colors"
// //           title="Register for the AIMLR 2026 Conference in Rome"
// //           aria-label="Register for the AIMLR 2026 Conference in Rome"
// //         >
// //           Register Now <ArrowRight className="w-4 h-4" />
// //         </Link>

// //         <Link
// //           to="/AbstractSubmission"
// //           className="flex items-center justify-center gap-2 px-8 py-3 border-2 border-gray-200 text-gray-700 font-semibold rounded hover:border-[#0091b5] hover:text-[#0091b5] transition-colors"
// //           title="Submit your full paper for AIMLR 2026 Conference"
// //           aria-label="Submit your full paper for AIMLR 2026 Conference"
// //         >
// //           Submit Full Paper
// //         </Link>
// //       </div>
// //     </div>
// //   );
// // };

// // export default CallForPapers;





// import React from "react";
// import {
//   FileText,
//   Users,
//   Upload,
//   Target,
//   Presentation,
//   CheckCircle,
//   Award,
//   ChevronRight,
//   ArrowRight
// } from "lucide-react";
// import { Link } from "react-router-dom";

// const CallForPapers: React.FC = () => {
//   return (
//     <div className="max-w-[1000px] mx-auto px-5 py-16 text-gray-800 font-sans">

//       {/* Header */}
//       <div className="border-b-2 border-[#304278] pb-3 mb-10">
//         <h2 className="text-[32px] font-bold text-[#1e3a8a] mt-8">
//           CALL FOR PAPERS – AIMLR 2026
//         </h2>
//         <p className="text-gray-500 text-[17px] mt-2">
//           Submit your research and join the global conversation on AI, ML and Robotics.
//         </p>
//       </div>

//       {/* About Card */}
//       <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-8">
//         <div className="flex items-center gap-3 mb-3">
//           <FileText className="w-6 h-6 text-[#1e3a8a]" />
//           <h3 className="text-[22px] font-bold">About the Call</h3>
//         </div>

//         <p className="text-gray-700 text-sm leading-relaxed">
//           AI, ML & Robotics Conference 2026 invites full-length research papers that present
//           original research contributions, innovative methodologies, or significant
//           applications in Artificial Intelligence, Machine Learning, and Robotics.
//         </p>
//       </div>

//       {/* Sections */}
//       <div className="space-y-3">

//         {/* Who Should Submit */}
//         <section>
//           <div className="flex items-center gap-3 mb-2">
//             <Users className="w-6 h-6 text-[#1e3a8a]" />
//             <h3 className="text-[22px] font-bold">Who Should Submit?</h3>
//           </div>

//           <ul className="ml-6 space-y-1">
//             {[
//               "Professors & Senior Researchers",
//               "Research Scientists",
//               "Industry Researchers",
//               "Academicians with completed research work"
//             ].map((item, i) => (
//               <li key={i} className="flex gap-2 text-gray-700 text-sm leading-relaxed">
//                 <ChevronRight className="w-4 h-4 mt-1 text-[#1e3a8a]" />
//                 {item}
//               </li>
//             ))}
//           </ul>
//         </section>

//         <hr className="border-gray-100" />

//         {/* Paper Guidelines */}
//         <section>
//           <div className="flex items-center gap-3 mb-2">
//             <Upload className="w-6 h-6 text-[#1e3a8a]" />
//             <h3 className="text-[22px] font-bold">Paper Guidelines</h3>
//           </div>

//           <ul className="ml-6 space-y-1">
//             {[
//               "Length: 6–10 pages",
//               "Original, unpublished work",
//               "Clear methodology and results"
//             ].map((item, i) => (
//               <li key={i} className="flex gap-2 text-gray-700 text-sm leading-relaxed">
//                 <ChevronRight className="w-4 h-4 mt-1 text-[#1e3a8a]" />
//                 {item}
//               </li>
//             ))}
//           </ul>
//         </section>

//         <hr className="border-gray-100" />

//         {/* Topics */}
//         <section>
//           <div className="flex items-center gap-3 mb-2">
//             <Target className="w-6 h-6 text-[#1e3a8a]" />
//             <h3 className="text-[22px] font-bold">Topics of Interest</h3>
//           </div>

//           <ul className="ml-6 space-y-1">
//             {[
//               "Artificial Intelligence",
//               "Machine Learning & Deep Learning",
//               "Robotics & Autonomous Systems",
//               "Generative AI",
//               "AI in Healthcare",
//               "Computer Vision & NLP",
//               "Human–Robot Interaction",
//               "Smart Systems & IoT"
//             ].map((item, i) => (
//               <li key={i} className="flex gap-2 text-gray-700 text-sm leading-relaxed">
//                 <ChevronRight className="w-4 h-4 mt-1 text-[#1e3a8a]" />
//                 {item}
//               </li>
//             ))}

//             <li className="flex gap-2">
//               <ChevronRight className="w-4 h-4 mt-1 text-[#1e3a8a]" />
//               <Link to="/sessions" className="text-blue-600 underline">
//                 more topics
//               </Link>
//             </li>
//           </ul>
//         </section>

//         <hr className="border-gray-100" />

//         {/* Review */}
//         <section>
//           <div className="flex items-center gap-3 mb-2">
//             <CheckCircle className="w-6 h-6 text-[#1e3a8a]" />
//             <h3 className="text-[22px] font-bold">Review Process</h3>
//           </div>

//           <p className="ml-6 text-gray-700 text-sm leading-relaxed">
//             Submitted papers will undergo a peer-review process to ensure academic quality and relevance.
//           </p>
//         </section>

//         <hr className="border-gray-100" />

//         {/* Presentation */}
//         <section>
//           <div className="flex items-center gap-3 mb-2">
//             <Presentation className="w-6 h-6 text-[#1e3a8a]" />
//             <h3 className="text-[22px] font-bold">Presentation Options</h3>
//           </div>

//           <ul className="ml-6 space-y-1">
//             {["Oral Presentation (In-Person or Virtual)"].map((item, i) => (
//               <li key={i} className="flex gap-2 text-gray-700 text-sm leading-relaxed">
//                 <ChevronRight className="w-4 h-4 mt-1 text-[#1e3a8a]" />
//                 {item}
//               </li>
//             ))}
//           </ul>
//         </section>

//         <hr className="border-gray-100" />

//         {/* Benefits */}
//         <section>
//           <div className="flex items-center gap-3 mb-2">
//             <Award className="w-6 h-6 text-[#1e3a8a]" />
//             <h3 className="text-[22px] font-bold">Benefits</h3>
//           </div>

//           <ul className="ml-6 space-y-1">
//             {[
//               "Publication in conference proceedings",
//               "Certificate of Presentation",
//               "Global academic visibility",
//               "Professional networking"
//             ].map((item, i) => (
//               <li key={i} className="flex gap-2 text-gray-700 text-sm leading-relaxed">
//                 <ChevronRight className="w-4 h-4 mt-1 text-[#1e3a8a]" />
//                 {item}
//               </li>
//             ))}
//           </ul>
//         </section>
//       </div>

//       {/* Buttons */}
//       <div className="flex gap-4 mt-12 pt-6 border-t">
//         <Link
//           to="/register"
//           className="flex items-center gap-2 bg-[#304278] text-white px-6 py-3 rounded-md font-semibold hover:opacity-90"
//         >
//           Register Now <ArrowRight className="w-4 h-4" />
//         </Link>

//         <Link
//           to="/AbstractSubmission"
//           className="border border-gray-300 px-6 py-3 rounded-md font-semibold text-gray-700 hover:border-[#0091b5] hover:text-[#0091b5]"
//         >
//           Submit Full Paper
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default CallForPapers;







import React from "react";
import {
  FileText,
  Users,
  Upload,
  Target,
  Presentation,
  CheckCircle,
  Award,
  ChevronRight,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

const CallForPapers: React.FC = () => {
  return (
    <div className="max-w-[1000px] mx-auto px-5 py-16 text-gray-800 font-sans">

      {/* Header */}
      <div className="border-b-2 border-[#304278] pb-4 mb-12">
        <h2 className="text-[32px] font-bold text-[#1e3a8a] mt-6">
          CALL FOR PAPERS – AIMLR 2026
        </h2>
        <p className="text-gray-500 text-[17px] mt-2">
          Submit your research and join the global conversation on AI, ML and Robotics.
        </p>
      </div>

      {/* About Card */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-10">
        <div className="flex items-center gap-3 mb-3">
          <FileText className="w-6 h-6 text-[#1e3a8a]" />
          <h3 className="text-[22px] font-bold">About the Call</h3>
        </div>

        <p className="text-gray-700 text-sm leading-relaxed">
          AI, ML & Robotics Conference 2026 invites full-length research papers that present
          original research contributions, innovative methodologies, or significant
          applications in Artificial Intelligence, Machine Learning, and Robotics.
        </p>
      </div>

      {/* Sections */}
      <div className="space-y-8">

        {/* Who Should Submit */}
        <section>
          <div className="flex items-center gap-3 mb-3">
            <Users className="w-6 h-6 text-[#1e3a8a]" />
            <h3 className="text-[22px] font-bold">Who Should Submit?</h3>
          </div>

          <ul className="ml-7 space-y-1">
            {[
              "Professors & Senior Researchers",
              "Research Scientists",
              "Industry Researchers",
              "Academicians with completed research work"
            ].map((item, i) => (
              <li key={i} className="flex gap-2 text-gray-700 text-sm leading-relaxed">
                <ChevronRight className="w-4 h-4 mt-1 text-[#1e3a8a]" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <hr className="border-gray-100 my-6" />

        {/* Paper Guidelines */}
        <section>
          <div className="flex items-center gap-3 mb-3">
            <Upload className="w-6 h-6 text-[#1e3a8a]" />
            <h3 className="text-[22px] font-bold">Paper Guidelines</h3>
          </div>

          <ul className="ml-7 space-y-1">
            {[
              "Length: 6–10 pages",
              "Original, unpublished work",
              "Clear methodology and results"
            ].map((item, i) => (
              <li key={i} className="flex gap-2 text-gray-700 text-sm leading-relaxed">
                <ChevronRight className="w-4 h-4 mt-1 text-[#1e3a8a]" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <hr className="border-gray-100 my-6" />

        {/* Topics */}
        <section>
          <div className="flex items-center gap-3 mb-3">
            <Target className="w-6 h-6 text-[#1e3a8a]" />
            <h3 className="text-[22px] font-bold">Topics of Interest</h3>
          </div>

          <ul className="ml-7 space-y-1">
            {[
              "Artificial Intelligence",
              "Machine Learning & Deep Learning",
              "Robotics & Autonomous Systems",
              "Generative AI",
              "AI in Healthcare",
              "Computer Vision & NLP",
              "Human–Robot Interaction",
              "Smart Systems & IoT"
            ].map((item, i) => (
              <li key={i} className="flex gap-2 text-gray-700 text-sm leading-relaxed">
                <ChevronRight className="w-4 h-4 mt-1 text-[#1e3a8a]" />
                {item}
              </li>
            ))}

            <li className="flex gap-2">
              <ChevronRight className="w-4 h-4 mt-1 text-[#1e3a8a]" />
              <Link to="/sessions" className="text-blue-600 underline">
                more topics
              </Link>
            </li>
          </ul>
        </section>

        <hr className="border-gray-100 my-6" />

        {/* Review */}
        <section>
          <div className="flex items-center gap-3 mb-3">
            <CheckCircle className="w-6 h-6 text-[#1e3a8a]" />
            <h3 className="text-[22px] font-bold">Review Process</h3>
          </div>

          <p className="ml-7 text-gray-700 text-sm leading-relaxed">
            Submitted papers will undergo a peer-review process to ensure academic quality and relevance.
          </p>
        </section>

        <hr className="border-gray-100 my-6" />

        {/* Presentation */}
        <section>
          <div className="flex items-center gap-3 mb-3">
            <Presentation className="w-6 h-6 text-[#1e3a8a]" />
            <h3 className="text-[22px] font-bold">Presentation Options</h3>
          </div>

          <ul className="ml-7 space-y-1">
            {["Oral Presentation (In-Person or Virtual)"].map((item, i) => (
              <li key={i} className="flex gap-2 text-gray-700 text-sm leading-relaxed">
                <ChevronRight className="w-4 h-4 mt-1 text-[#1e3a8a]" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <hr className="border-gray-100 my-6" />

        {/* Benefits */}
        <section>
          <div className="flex items-center gap-3 mb-3">
            <Award className="w-6 h-6 text-[#1e3a8a]" />
            <h3 className="text-[22px] font-bold">Benefits</h3>
          </div>

          <ul className="ml-7 space-y-1">
            {[
              "Publication in conference proceedings",
              "Certificate of Presentation",
              "Global academic visibility",
              "Professional networking"
            ].map((item, i) => (
              <li key={i} className="flex gap-2 text-gray-700 text-sm leading-relaxed">
                <ChevronRight className="w-4 h-4 mt-1 text-[#1e3a8a]" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-16 pt-8 border-t">
        <Link
          to="/register"
          className="flex items-center gap-2 bg-[#304278] text-white px-6 py-3 rounded-md font-semibold hover:opacity-90"
        >
          Register Now <ArrowRight className="w-4 h-4" />
        </Link>

        <Link
          to="/AbstractSubmission"
          className="border border-gray-300 px-6 py-3 rounded-md font-semibold text-gray-700 hover:border-[#0091b5] hover:text-[#0091b5]"
        >
          Submit Full Paper
        </Link>
      </div>
    </div>
  );
};

export default CallForPapers;