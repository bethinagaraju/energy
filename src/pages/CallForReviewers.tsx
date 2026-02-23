// import React from "react";
// import {
//   FileText,
//   Users,
//   Presentation,
//   Award,
//   ChevronRight,
//   ArrowRight
// } from "lucide-react";
// import { Link } from "react-router-dom";


// const CallForReviewers: React.FC = () => {
//   return (
//     <>
 



//     <div className="max-w-5xl mx-auto px-6 py-12 font-sans text-gray-800">

//       {/* Page Header */}
//       <div className="mb-12 border-b-2 border-[#304278] pb-4">
//         <h1 className="text-3xl md:text-4xl font-bold text-blue-900">
//           CALL FOR REVIEWERS – AIMLR 2026
//         </h1>
//         <p className="mt-2 text-gray-500 text-lg">
//           Submit your research and join the global conversation on AI, ML and Robotics.
//         </p>
//       </div>

//       {/* About the Call */}
//       <div className="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
//         <div className="flex items-center gap-3 mb-4">
//           <FileText className="w-6 h-6 text-blue-900" />
//           <h3 className="text-2xl font-bold text-gray-900">About the Call</h3>
//         </div>
//         <p className="text-gray-700 leading-relaxed">
//           We invite qualified researchers and academicians to join the Review Committee of AIMLR 2026 and contribute to maintaining the academic quality of the conference.
//         </p>
//       </div>

//       <div className="grid gap-4">

//         {/* Who Can Apply? */}
//         <section>
//           <div className="flex items-center gap-3">
//             <div className="p-2 rounded-lg text-blue-900">
//               <Users className="w-6 h-6" />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-900">Who Can Apply?</h3>
//           </div>
//           <ul className="space-y-1 ml-2 md:ml-12">
//             {[
//               "Professors & Associate Professors",
//               "Postdoctoral Researchers",
//               "Experienced Researchers"
//             ].map((item, idx) => (
//               <li key={idx} className="flex items-start gap-3">
//                 <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
//                 <span className="leading-relaxed text-gray-700">{item}</span>
//               </li>
//             ))}
//           </ul>
//         </section>

//         <hr className="border-gray-100" />

//         {/* Reviewer Responsibilities */}
//         <section>
//           <div className="flex items-center gap-3">
//             <div className="p-2 rounded-lg text-blue-900">
//               <Presentation className="w-6 h-6" />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-900">Reviewer Responsibilities</h3>
//           </div>
//           <ul className="space-y-1 ml-2 md:ml-12">
//             {[
//               "Review abstracts or papers",
//               "Provide constructive feedback",
//               "Ensure topic relevance and quality"
//             ].map((item, idx) => (
//               <li key={idx} className="flex items-start gap-3">
//                 <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
//                 <span className="leading-relaxed text-gray-700">{item}</span>
//               </li>
//             ))}
//           </ul>
//         </section>

//         <hr className="border-gray-100" />

//         {/* Reviewer Benefits */}
//         <section>
//           <div className="flex items-center gap-3">
//             <div className="p-2 rounded-lg text-blue-900">
//               <Award className="w-6 h-6" />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-900">Reviewer Benefits</h3>
//           </div>
//           <ul className="space-y-1 ml-2 md:ml-12">
//             {[
//               "Reviewer Certificate",
//               "Recognition on conference website",
//               "Academic networking opportunities"
//             ].map((item, idx) => (
//               <li key={idx} className="flex items-start gap-3">
//                 <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
//                 <span className="leading-relaxed text-gray-700">{item}</span>
//               </li>
//             ))}
//           </ul>
//         </section>

//       </div>

//       {/* Buttons */}
//       <div className="flex flex-col sm:flex-row gap-4 mt-16 border-t pt-8">

//         <Link
//           to="/register"
//           className="flex items-center justify-center gap-2 px-8 py-3 bg-[#304278] text-white font-semibold rounded hover:bg-[#304278] transition-colors"
//           title="Register for the AIMLR 2026 Conference in Rome"
//           aria-label="Register for the AIMLR 2026 Conference in Rome"
//         >
//           Register Now <ArrowRight className="w-4 h-4" />
//         </Link>

//         <Link
//           to="/AbstractSubmission"
//           className="flex items-center justify-center gap-2 px-8 py-3 border-2 border-gray-200 text-gray-700 font-semibold rounded hover:border-[#0091b5] hover:text-[#0091b5] transition-colors"
//           title="Join as Reviewer for AIMLR 2026 Conference"
//           aria-label="Join as Reviewer for AIMLR 2026 Conference"
//         >
//           Join as Reviewer
//         </Link>
//       </div>
//     </div>
//     </>
//   );
// };

// export default CallForReviewers;







import React from "react";
import {
  FileText,
  Users,
  Presentation,
  Award,
  ChevronRight,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

const CallForReviewers: React.FC = () => {
  return (
    <div className="max-w-[1000px] mx-auto px-5 py-16 text-gray-800 font-sans">

      {/* Header */}
      <div className="border-b-2 border-[#304278] pb-4 mb-12">
        <h1 className="text-[32px] font-bold text-[#1e3a8a] mt-6">
          CALL FOR REVIEWERS – AIMLR 2026
        </h1>
        <p className="text-gray-500 text-[17px] mt-2">
          Submit your research and join the global conversation on AI, ML and Robotics.
        </p>
      </div>

      {/* About */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-10">
        <div className="flex items-center gap-3 mb-3">
          <FileText className="w-6 h-6 text-[#1e3a8a]" />
          <h3 className="text-[22px] font-bold">About the Call</h3>
        </div>

        <p className="text-gray-700 text-sm leading-relaxed">
          We invite qualified researchers and academicians to join the Review Committee
          of AIMLR 2026 and contribute to maintaining the academic quality of the conference.
        </p>
      </div>

      {/* Sections */}
      <div className="space-y-8">

        {/* Who */}
        <section>
          <div className="flex items-center gap-3 mb-3">
            <Users className="w-6 h-6 text-[#1e3a8a]" />
            <h3 className="text-[22px] font-bold">Who Can Apply?</h3>
          </div>

          <ul className="ml-7 space-y-1">
            {[
              "Professors & Associate Professors",
              "Postdoctoral Researchers",
              "Experienced Researchers"
            ].map((item, i) => (
              <li key={i} className="flex gap-2 text-gray-700 text-sm leading-relaxed">
                <ChevronRight className="w-4 h-4 mt-1 text-[#1e3a8a]" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <hr className="border-gray-100 my-6" />

        {/* Responsibilities */}
        <section>
          <div className="flex items-center gap-3 mb-3">
            <Presentation className="w-6 h-6 text-[#1e3a8a]" />
            <h3 className="text-[22px] font-bold">Reviewer Responsibilities</h3>
          </div>

          <ul className="ml-7 space-y-1">
            {[
              "Review abstracts or papers",
              "Provide constructive feedback",
              "Ensure topic relevance and quality"
            ].map((item, i) => (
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
            <h3 className="text-[22px] font-bold">Reviewer Benefits</h3>
          </div>

          <ul className="ml-7 space-y-1">
            {[
              "Reviewer Certificate",
              "Recognition on conference website",
              "Academic networking opportunities"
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
          Join as Reviewer
        </Link>
      </div>
    </div>
  );
};

export default CallForReviewers;