
// // import React from "react";
// // import { 
// //   ClipboardCheck, 
// //   Mic2, 
// //   ImageIcon, 
// //   MonitorPlay, 
// //   Award, 
// //   ChevronRight, 
// //   ArrowRight,
// //   CalendarDays
// // } from "lucide-react";
// // import { Link } from "react-router-dom";

// // const ConferenceGuidelines: React.FC = () => {
// //   return (
// //     <div className="max-w-5xl mx-auto px-6 py-2 font-sans text-gray-800">

// //       {/* Page Header */}
// //       <div className="mb-12 border-b-2 border-[#304278] pb-4">
// //         <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
// //           Conference Guidelines
// //         </h2>
// //         <p className="mt-2 text-gray-500 text-lg">
// //           Please review the following information to ensure a smooth conference experience.
// //         </p>
// //       </div>

// //       {/* Conference Details */}
// //       <div className="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
// //         <div className="flex items-center gap-3 mb-4">
// //           <CalendarDays className="w-6 h-6 text-blue-900" />
// //           <h3 className="text-2xl font-bold text-gray-900">Conference Details</h3>
// //         </div>
// //         <ul className="space-y-2 text-gray-700">
// //           <li><strong>Date:</strong> July 28, 2026</li>
// //           <li><strong>Time:</strong> 8:00 AM</li>
// //           <li><strong>Location:</strong> Rome, Italy</li>
// //           <li><strong>Venue:</strong> Crowne Plaza-St. Peter's Rome, Italy</li>
// //         </ul>
// //       </div>

// //       <div className="grid gap-4">

// //         {/* 1. Registration */}
// //         <section>
// //           <div className="flex items-center gap-3">
// //             <div className="p-2 rounded-lg text-blue-900">
// //               <ClipboardCheck className="w-6 h-6" />
// //             </div>
// //             <h3 className="text-2xl font-bold text-gray-900">Registration</h3>
// //           </div>
// //           <ul className="space-y-1 ml-2 md:ml-12">
// //             {[
// //               "Registrations start at 08:00 AM on July 28, 2026 in Crowne Plaza - St. Peter’s Rome, Italy.",
// //               "The registration desk will remain open from 8 AM during the conference.",
// //               "You will receive a conference kit with your name tag and program booklet.",
// //               "On-site coordinators will be available to assist you at all times.",
// //               "Lunch vouchers will be provided and must be handed to the restaurant staff."
// //             ].map((item, idx) => (
// //               <li key={idx} className="flex items-start gap-3">
// //                 <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
// //                 <span className="leading-relaxed text-gray-700">{item}</span>
// //               </li>
// //             ))}
// //           </ul>
// //         </section>

// //         <hr className="border-gray-100" />

// //         {/* 2. Speaker Guidelines */}
// //         <section>
// //           <div className="flex items-center gap-3">
// //             <div className="p-2 rounded-lg text-blue-900">
// //               <Mic2 className="w-6 h-6" />
// //             </div>
// //             <h3 className="text-2xl font-bold text-gray-900">Speaker Guidelines</h3>
// //           </div>
// //           <ul className="space-y-1 ml-2 md:ml-12">
// //             {[
// //               "Please be available in the meeting room from the start time of the conference on your presentation day.",
// //               "Presentation time: 20–25 minutes (prepare 17–19 minutes to allow for Q&A).",
// //               "The official language of the conference is English.",
// //               "Submit presentation in PDF or PPT format.",
// //               "Submit slides 15 days prior and also bring a backup copy.",
// //               "The room is equipped with projector, screen, laptop, audio setup, and pointer.",
// //               "Use of personal laptops is discouraged unless necessary.",
// //               "Windows users must ensure compatibility with MAC systems."
// //             ].map((item, idx) => (
// //               <li key={idx} className="flex items-start gap-3">
// //                 <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
// //                 <span className="leading-relaxed text-gray-700">{item}</span>
// //               </li>
// //             ))}
// //           </ul>
// //         </section>

// //         <hr className="border-gray-100" />

// //         {/* 3. Poster Guidelines */}
// //         <section>
// //           <div className="flex items-center gap-3">
// //             <div className="p-2 rounded-lg text-blue-900">
// //               <ImageIcon className="w-6 h-6" />
// //             </div>
// //             <h3 className="text-2xl font-bold text-gray-900">Poster Guidelines</h3>
// //           </div>
// //           <ul className="space-y-1 ml-2 md:ml-12">
// //             {[
// //               "Poster numbers will be assigned in the final program.",
// //               "Hang your poster 1 hour before the session begins.",
// //               "Poster size: 1m (width) × 1m (height).",
// //               "Posters must be printed beforehand—onsite printing is not available.",
// //               "Presenters must remain with their posters during the session.",
// //               "Posters left behind will be disposed of after the event."
// //             ].map((item, idx) => (
// //               <li key={idx} className="flex items-start gap-3">
// //                 <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
// //                 <span className="leading-relaxed text-gray-700">{item}</span>
// //               </li>
// //             ))}
// //           </ul>
// //         </section>

// //         <hr className="border-gray-100" />

// //         {/* 4. Virtual Guidelines */}
// //         <section>
// //           <div className="flex items-center gap-3">
// //             <div className="p-2 rounded-lg text-blue-900">
// //               <MonitorPlay className="w-6 h-6" />
// //             </div>
// //             <h3 className="text-2xl font-bold text-gray-900">Virtual Presentation Guidelines</h3>
// //           </div>
// //           <ul className="space-y-1 ml-2 md:ml-12">
// //             {[
// //               "Virtual presentations allow remote participation.",
// //               "Meeting access details will be provided prior to the conference.",
// //               "Join the meeting 30 minutes early for setup.",
// //               "Allocated time: 20–25 minutes (prepare for 17–19 minutes).",
// //               "If submitting a recorded talk, send it at least 10 days before the event."
// //             ].map((item, idx) => (
// //               <li key={idx} className="flex items-start gap-3">
// //                 <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
// //                 <span className="leading-relaxed text-gray-700">{item}</span>
// //               </li>
// //             ))}
// //           </ul>
// //         </section>

// //         <hr className="border-gray-100" />

// //         {/* 5. Certification */}
// //         <section>
// //           <div className="flex items-center gap-3">
// //             <div className="p-2 rounded-lg text-blue-900">
// //               <Award className="w-6 h-6" />
// //             </div>
// //             <h3 className="text-2xl font-bold text-gray-900">Certification</h3>
// //           </div>
// //           <ul className="space-y-1 ml-2 md:ml-12">
// //             {[
// //               "All attendees will receive a certificate signed by the organizing committee.",
// //               "Details will be printed as per registration records — request changes at least one month prior.",
// //               "Certificates will be issued during or after the session.",
// //               "E-certificates will be emailed within 2–3 working days after the event.",
// //               "Co-authors not attending will not receive certificates."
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
        
// //         <Link to="/register" className="flex items-center justify-center gap-2 px-8 py-3 bg-[#304278] text-white font-semibold rounded hover:bg-[#304278] transition-colors">
// //           Register Now <ArrowRight className="w-4 h-4" />
// //         </Link>

// //         <Link to="/AbstractSubmission" className="flex items-center justify-center gap-2 px-8 py-3 border-2 border-gray-200 text-gray-700 font-semibold rounded hover:border-[#0091b5] hover:text-[#0091b5] transition-colors">
// //           Abstract Submission
// //         </Link>
// //       </div>
// //     </div>
// //   );
// // };

// // export default ConferenceGuidelines;






// import React from "react";
// import { 
//   ClipboardCheck, 
//   Mic2, 
//   ImageIcon, 
//   MonitorPlay, 
//   Award, 
//   ChevronRight, 
//   ArrowRight,
//   CalendarDays
// } from "lucide-react";
// import { Link } from "react-router-dom";

// const ConferenceGuidelines: React.FC = () => {
//   return (
//     <div className="max-w-5xl mx-auto px-6 py-8 md:py-12 font-sans text-gray-800">

//       {/* Page Header */}
//       <div className="mb-12 md:mb-16 border-b-2 border-[#304278] pb-6 md:pb-8">
//         <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
//           Conference Guidelines
//         </h2>
//         <p className="mt-3 md:mt-4 text-gray-500 text-lg">
//           Please review the following information to ensure a smooth conference experience.
//         </p>
//       </div>

//       {/* Conference Details */}
//       <div className="mb-12 md:mb-16 p-6 md:p-8 bg-gray-50 rounded-lg border border-gray-200">
//         <div className="flex items-center gap-3 mb-5 md:mb-6">
//           <CalendarDays className="w-6 h-6 text-blue-900" />
//           <h3 className="text-2xl font-bold text-gray-900">Conference Details</h3>
//         </div>
//         <ul className="space-y-3 md:space-y-4 text-gray-700 text-base">
//           <li><strong>Date:</strong> July 28, 2026</li>
//           <li><strong>Time:</strong> 8:00 AM</li>
//           <li><strong>Location:</strong> Rome, Italy</li>
//           <li><strong>Venue:</strong> Crowne Plaza-St. Peter's Rome, Italy</li>
//         </ul>
//       </div>

//       {/* Guidelines Sections */}
//       <div className="space-y-10 md:space-y-14">

//         {/* 1. Registration */}
//         <section>
//           <div className="flex items-center gap-3 mb-5 md:mb-6">
//             <div className="p-2 rounded-lg text-blue-900">
//               <ClipboardCheck className="w-6 h-6" />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-900">Registration</h3>
//           </div>
//           <ul className="space-y-3 md:space-y-4 ml-2 md:ml-12">
//             {[
//               "Registrations start at 08:00 AM on July 28, 2026 in Crowne Plaza - St. Peter’s Rome, Italy.",
//               "The registration desk will remain open from 8 AM during the conference.",
//               "You will receive a conference kit with your name tag and program booklet.",
//               "On-site coordinators will be available to assist you at all times.",
//               "Lunch vouchers will be provided and must be handed to the restaurant staff."
//             ].map((item, idx) => (
//               <li key={idx} className="flex items-start gap-3">
//                 <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
//                 <span className="leading-relaxed text-gray-700">{item}</span>
//               </li>
//             ))}
//           </ul>
//         </section>

//         <hr className="border-gray-100 my-8 md:my-12" />

//         {/* 2. Speaker Guidelines */}
//         <section>
//           <div className="flex items-center gap-3 mb-5 md:mb-6">
//             <div className="p-2 rounded-lg text-blue-900">
//               <Mic2 className="w-6 h-6" />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-900">Speaker Guidelines</h3>
//           </div>
//           <ul className="space-y-3 md:space-y-4 ml-2 md:ml-12">
//             {[
//               "Please be available in the meeting room from the start time of the conference on your presentation day.",
//               "Presentation time: 20–25 minutes (prepare 17–19 minutes to allow for Q&A).",
//               "The official language of the conference is English.",
//               "Submit presentation in PDF or PPT format.",
//               "Submit slides 15 days prior and also bring a backup copy.",
//               "The room is equipped with projector, screen, laptop, audio setup, and pointer.",
//               "Use of personal laptops is discouraged unless necessary.",
//               "Windows users must ensure compatibility with MAC systems."
//             ].map((item, idx) => (
//               <li key={idx} className="flex items-start gap-3">
//                 <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
//                 <span className="leading-relaxed text-gray-700">{item}</span>
//               </li>
//             ))}
//           </ul>
//         </section>

//         <hr className="border-gray-100 my-8 md:my-12" />

//         {/* 3. Poster Guidelines */}
//         <section>
//           <div className="flex items-center gap-3 mb-5 md:mb-6">
//             <div className="p-2 rounded-lg text-blue-900">
//               <ImageIcon className="w-6 h-6" />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-900">Poster Guidelines</h3>
//           </div>
//           <ul className="space-y-3 md:space-y-4 ml-2 md:ml-12">
//             {[
//               "Poster numbers will be assigned in the final program.",
//               "Hang your poster 1 hour before the session begins.",
//               "Poster size: 1m (width) × 1m (height).",
//               "Posters must be printed beforehand—onsite printing is not available.",
//               "Presenters must remain with their posters during the session.",
//               "Posters left behind will be disposed of after the event."
//             ].map((item, idx) => (
//               <li key={idx} className="flex items-start gap-3">
//                 <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
//                 <span className="leading-relaxed text-gray-700">{item}</span>
//               </li>
//             ))}
//           </ul>
//         </section>

//         <hr className="border-gray-100 my-8 md:my-12" />

//         {/* 4. Virtual Guidelines */}
//         <section>
//           <div className="flex items-center gap-3 mb-5 md:mb-6">
//             <div className="p-2 rounded-lg text-blue-900">
//               <MonitorPlay className="w-6 h-6" />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-900">Virtual Presentation Guidelines</h3>
//           </div>
//           <ul className="space-y-3 md:space-y-4 ml-2 md:ml-12">
//             {[
//               "Virtual presentations allow remote participation.",
//               "Meeting access details will be provided prior to the conference.",
//               "Join the meeting 30 minutes early for setup.",
//               "Allocated time: 20–25 minutes (prepare for 17–19 minutes).",
//               "If submitting a recorded talk, send it at least 10 days before the event."
//             ].map((item, idx) => (
//               <li key={idx} className="flex items-start gap-3">
//                 <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
//                 <span className="leading-relaxed text-gray-700">{item}</span>
//               </li>
//             ))}
//           </ul>
//         </section>

//         <hr className="border-gray-100 my-8 md:my-12" />

//         {/* 5. Certification */}
//         <section>
//           <div className="flex items-center gap-3 mb-5 md:mb-6">
//             <div className="p-2 rounded-lg text-blue-900">
//               <Award className="w-6 h-6" />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-900">Certification</h3>
//           </div>
//           <ul className="space-y-3 md:space-y-4 ml-2 md:ml-12">
//             {[
//               "All attendees will receive a certificate signed by the organizing committee.",
//               "Details will be printed as per registration records — request changes at least one month prior.",
//               "Certificates will be issued during or after the session.",
//               "E-certificates will be emailed within 2–3 working days after the event.",
//               "Co-authors not attending will not receive certificates."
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
//       <div className="flex flex-col sm:flex-row gap-4 mt-16 md:mt-20 border-t pt-10 md:pt-12">
//         <Link 
//           to="/register" 
//           className="flex items-center justify-center gap-2 px-8 py-3 bg-[#304278] text-white font-semibold rounded hover:bg-[#304278] transition-colors"
//         >
//           Register Now <ArrowRight className="w-4 h-4" />
//         </Link>

//         <Link 
//           to="/AbstractSubmission" 
//           className="flex items-center justify-center gap-2 px-8 py-3 border-2 border-gray-200 text-gray-700 font-semibold rounded hover:border-[#0091b5] hover:text-[#0091b5] transition-colors"
//         >
//           Abstract Submission
//         </Link>
//       </div>

//     </div>
//   );
// };

// export default ConferenceGuidelines;










import React from "react";
import { 
  ClipboardCheck, 
  Mic2, 
  ImageIcon, 
  MonitorPlay, 
  Award, 
  ChevronRight, 
  ArrowRight,
  CalendarDays
} from "lucide-react";
import { Link } from "react-router-dom";

const ConferenceGuidelines: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-6 py-6 md:py-8 font-sans text-gray-800">

      {/* Page Header */}
      <div className="mb-8 md:mb-10 border-b-2 border-[#304278] pb-5 md:mt-32 mt-40">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
          Conference Guidelines
        </h2>
        <p className="mt-2 text-gray-500 text-base md:text-lg">
          Please review the following information to ensure a smooth conference experience.
        </p>
      </div>

      {/* Conference Details */}
      <div className="mb-8 p-5 md:p-6 bg-gray-50 rounded-lg border border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <CalendarDays className="w-6 h-6 text-blue-900" />
          <h3 className="text-xl md:text-2xl font-bold text-gray-900">Conference Details</h3>
        </div>
        <ul className="space-y-2 text-gray-700 text-sm md:text-base">
          <li><strong>Date:</strong> July 28, 2026</li>
          <li><strong>Time:</strong> 8:00 AM</li>
          <li><strong>Location:</strong> Rome, Italy</li>
          <li><strong>Venue:</strong> Crowne Plaza-St. Peter's Rome, Italy</li>
        </ul>
      </div>

      {/* Guidelines Sections */}
      <div className="space-y-8 md:space-y-10">

        {/* 1. Registration */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg text-blue-900">
              <ClipboardCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900">Registration</h3>
          </div>
          <ul className="space-y-2 ml-2 md:ml-10">
            {[
              "Registrations start at 08:00 AM on July 28, 2026 in Crowne Plaza - St. Peter’s Rome, Italy.",
              "The registration desk will remain open from 8 AM during the conference.",
              "You will receive a conference kit with your name tag and program booklet.",
              "On-site coordinators will be available to assist you at all times.",
              "Lunch vouchers will be provided and must be handed to the restaurant staff."
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
                <span className="leading-relaxed text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <hr className="border-gray-100 my-6 md:my-8" />

        {/* 2. Speaker Guidelines */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg text-blue-900">
              <Mic2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900">Speaker Guidelines</h3>
          </div>
          <ul className="space-y-2 ml-2 md:ml-10">
            {[
              "Please be available in the meeting room from the start time of the conference on your presentation day.",
              "Presentation time: 20–25 minutes (prepare 17–19 minutes to allow for Q&A).",
              "The official language of the conference is English.",
              "Submit presentation in PDF or PPT format.",
              "Submit slides 15 days prior and also bring a backup copy.",
              "The room is equipped with projector, screen, laptop, audio setup, and pointer.",
              "Use of personal laptops is discouraged unless necessary.",
              "Windows users must ensure compatibility with MAC systems."
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
                <span className="leading-relaxed text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <hr className="border-gray-100 my-6 md:my-8" />

        {/* 3. Poster Guidelines */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg text-blue-900">
              <ImageIcon className="w-6 h-6" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900">Poster Guidelines</h3>
          </div>
          <ul className="space-y-2 ml-2 md:ml-10">
            {[
              "Poster numbers will be assigned in the final program.",
              "Hang your poster 1 hour before the session begins.",
              "Poster size: 1m (width) × 1m (height).",
              "Posters must be printed beforehand—onsite printing is not available.",
              "Presenters must remain with their posters during the session.",
              "Posters left behind will be disposed of after the event."
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
                <span className="leading-relaxed text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <hr className="border-gray-100 my-6 md:my-8" />

        {/* 4. Virtual Guidelines */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg text-blue-900">
              <MonitorPlay className="w-6 h-6" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900">Virtual Presentation Guidelines</h3>
          </div>
          <ul className="space-y-2 ml-2 md:ml-10">
            {[
              "Virtual presentations allow remote participation.",
              "Meeting access details will be provided prior to the conference.",
              "Join the meeting 30 minutes early for setup.",
              "Allocated time: 20–25 minutes (prepare for 17–19 minutes).",
              "If submitting a recorded talk, send it at least 10 days before the event."
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
                <span className="leading-relaxed text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <hr className="border-gray-100 my-6 md:my-8" />

        {/* 5. Certification */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg text-blue-900">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900">Certification</h3>
          </div>
          <ul className="space-y-2 ml-2 md:ml-10">
            {[
              "All attendees will receive a certificate signed by the organizing committee.",
              "Details will be printed as per registration records — request changes at least one month prior.",
              "Certificates will be issued during or after the session.",
              "E-certificates will be emailed within 2–3 working days after the event.",
              "Co-authors not attending will not receive certificates."
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <ChevronRight className="w-5 h-5 text-[#272b5f] mt-0.5 shrink-0" />
                <span className="leading-relaxed text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </section>

      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mt-10 md:mt-12 border-t pt-8 md:pt-10">
        <Link 
          to="/register" 
          className="flex items-center justify-center gap-2 px-8 py-3 bg-[#304278] text-white font-semibold rounded hover:bg-[#304278] transition-colors"
        >
          Register Now <ArrowRight className="w-4 h-4" />
        </Link>

        <Link 
          to="/AbstractSubmission" 
          className="flex items-center justify-center gap-2 px-8 py-3 border-2 border-gray-200 text-gray-700 font-semibold rounded hover:border-[#0091b5] hover:text-[#0091b5] transition-colors"
        >
          Abstract Submission
        </Link>
      </div>

    </div>
  );
};

export default ConferenceGuidelines;