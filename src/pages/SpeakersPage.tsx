
// // import React from "react";
// // import Header from "../components/Header";
// // import { Link } from "react-router-dom";
// // // import SpeakersBottomSection from "../components/SpeakersBottomSection";
// // import EndFooter from "../components/EndFooter";
// // // import { Helmet } from "react-helmet-async";
// // // import { useConference } from "../contexts/ConferenceContext";


// // const SpeakersPage: React.FC = () => {
// // //   const { data } = useConference();

// //   const speakersList: any[] =
// //     data?.speakers?.map((s: any) => ({
// //       image: s.imagePath,
// //       alt: `${s.name} – ${s.speakerType} | ${s.university}`,
// //       name: s.name,
// //       title: s.university,
// //       company: "",
// //       type: s.speakerType,
// //       slug: s.slug,
// //     })) ?? [];

// //   const committeeList =
// //     data?.committee?.map((c: any) => ({ name: c.name, university: c.university })) ?? [];

// //   return (
// //     <>
// //       <Helmet>
// //         <meta name="robots" content="noindex, follow" />
// //       </Helmet>

// //       <Header />
// //       {/* <SpeakersBanner /> */}

// //       {/* ===================== CONTENT ===================== */}
// //       <section className="container mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">

// //         {/* ===================== SPEAKERS ===================== */}
// //         <div className="md:col-span-2">
// //           <h2 className="text-3xl font-bold text-[#1F2937] mb-8">
// //             PharmaTech 2026 Speakers
// //           </h2>

// //           <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
// //             {speakersList.map((speaker: any, i: number) => (
           
// //             <Link
// //   key={speaker.slug || i}
// //   to={`/speakers/${speaker.slug}`}
// //   className="group relative overflow-hidden block cursor-pointer
// //              transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
// // >
// //   <img
// //     src={speaker.image}
// //     alt={speaker.alt}
// //     className="w-full aspect-square object-cover
// //                transition-all duration-500 group-hover:scale-110 group-hover:grayscale"
// //   />

// //   {/* Gradient overlay */}
// //   <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

// //   {/* View profile indicator */}
// //   <div className="absolute inset-0 flex items-center justify-center 
// //                   opacity-0 group-hover:opacity-100 transition duration-300">
// //     <span className="bg-white/90 text-[#c9ab63] px-4 py-2 text-sm font-semibold">
// //       View Profile →
// //     </span>
// //   </div>

// //   {/* Text */}
// //   <div className="absolute bottom-0 left-0 p-4 text-white w-full">
// //     <h3 className="text-xl font-semibold leading-tight">{speaker.name}</h3>
// //     <p className="text-sm opacity-90">{speaker.title}</p>
// //     <p className="text-sm opacity-90">{speaker.type}</p>
// //   </div>
// // </Link>


// //             ))}
// //           </div>

// //           <p className="text-sm text-[#4B5563] mt-6 text-center">
// //             Additional speakers and session details will be announced shortly.
// //           </p>
// //         </div>

// //         {/* ===================== COMMITTEE ===================== */}
// //         <aside className="border-l pl-6">
// //           <h3 className="text-xl font-semibold text-[#1F2937] mb-6 border-b pb-2">
// //             Scientific Committee
// //           </h3>

// //           <div className="space-y-5">
// //             {committeeList.map((member, i) => (
// //               <div key={i} className="pl-3 border-l-2 border-[#C9AB63]">
// //                 <h4 className="font-medium text-[#1F2937]">
// //                   {member.name}
// //                 </h4>
// //                 <p className="text-sm text-[#4B5563]">
// //                   {member.university}
// //                 </p>
// //               </div>
// //             ))}
// //           </div>
// //         </aside>

// //       </section>

// //       {/* ===================== CTA + FOOTER ===================== */}
// //       {/* <SpeakersBottomSection /> */}
// //       <EndFooter />
// //     </>
// //   );
// // };

// // export default SpeakersPage;



// import React from "react";
// import Header from "../components/Header";
// import { Link } from "react-router-dom";
// import EndFooter from "../components/EndFooter";
// // import { Helmet } from "react-helmet-async";

// const SpeakersPage: React.FC = () => {
//   /* ================= STATIC SPEAKERS ================= */
//   const speakersData = [
//     {
//       id: 81,
//       name: "Speaker-1",
//       university: "jntuh",
//       imagePath:
//         "https://roboticsaisummit.com/uploads/speakersimages/1771928891424_uifaces-human-avatar__1_.jpg",
//       speakerType: "Keynote",
//       orderIndex: 1,
//       visible: true,
//       slug: "speaker1",
//     },
//     {
//       id: 85,
//       name: "Speaker-5",
//       university: "Anurag",
//       imagePath:
//         "https://roboticsaisummit.com/uploads/speakersimages/1771929257567_uifaces-human-avatar__5_.jpg",
//       speakerType: "Keynote",
//       orderIndex: 2,
//       visible: true,
//       slug: null,
//     },
//     {
//       id: 82,
//       name: "Speaker-2",
//       university: "OU",
//       imagePath:
//         "https://roboticsaisummit.com/uploads/speakersimages/1771928955726_uifaces-popular-avatar__2_.jpg",
//       speakerType: "Speaker",
//       orderIndex: 3,
//       visible: true,
//       slug: null,
//     },
//     {
//       id: 83,
//       name: "Speaker-3",
//       university: "Vaagdevi",
//       imagePath:
//         "https://roboticsaisummit.com/uploads/speakersimages/1771929006132_uifaces-popular-avatar__3_.jpg",
//       speakerType: "Speaker",
//       orderIndex: 4,
//       visible: true,
//       slug: null,
//     },
//     {
//       id: 84,
//       name: "Speaker-4",
//       university: "SRU",
//       imagePath:
//         "https://roboticsaisummit.com/uploads/speakersimages/1771929224828_uifaces-human-avatar__4_.jpg",
//       speakerType: "Speaker",
//       orderIndex: 5,
//       visible: true,
//       slug: null,
//     },
//     {
//       id: 86,
//       name: "Speaker-6",
//       university: "VIT",
//       imagePath:
//         "https://roboticsaisummit.com/uploads/speakersimages/1771929289486_uifaces-popular-avatar__6_.jpg",
//       speakerType: "Speaker",
//       orderIndex: 6,
//       visible: true,
//       slug: null,
//     },
//     {
//       id: 87,
//       name: "Speaker-7",
//       university: "JNTUH",
//       imagePath:
//         "https://roboticsaisummit.com/uploads/speakersimages/1771929368381_uifaces-popular-avatar__7_.jpg",
//       speakerType: "Speaker",
//       orderIndex: 7,
//       visible: true,
//       slug: null,
//     },
//     {
//       id: 88,
//       name: "Speaker-8",
//       university: "PRU",
//       imagePath:
//         "https://roboticsaisummit.com/uploads/speakersimages/1771929481532_uifaces-popular-avatar__8_.jpg",
//       speakerType: "Speaker",
//       orderIndex: 8,
//       visible: true,
//       slug: null,
//     },
//     {
//       id: 89,
//       name: "Speaker-9",
//       university: "Karim-Uni",
//       imagePath:
//         "https://roboticsaisummit.com/uploads/speakersimages/1771929688910_uifaces-popular-avatar__8_.jpg",
//       speakerType: "Keynote",
//       orderIndex: 9,
//       visible: true,
//       slug: null,
//     },
//     {
//       id: 90,
//       name: "Speaker-10",
//       university: "Warangal-Uni",
//       imagePath:
//         "https://roboticsaisummit.com/uploads/speakersimages/1771929732450_uifaces-human-avatar.jpg",
//       speakerType: "Keynote",
//       orderIndex: 10,
//       visible: true,
//       slug: null,
//     },
//   ];

//   /* ================= PREP ================= */
//   const speakersList = speakersData
//     .filter((s) => s.visible)
//     .sort((a, b) => a.orderIndex - b.orderIndex)
//     .map((s) => {
//       const slug =
//         s.slug ||
//         s.name.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "");

//       return {
//         image: s.imagePath,
//         alt: `${s.name} – ${s.speakerType} | ${s.university}`,
//         name: s.name,
//         title: s.university,
//         type: s.speakerType,
//         slug,
//       };
//     });

//   /* ================= UI ================= */
//   return (
//     <>


//       <Header />

//       <section className="container mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">
//         {/* ================= SPEAKERS ================= */}
//         <div className="md:col-span-2">
//           <h2 className="text-3xl font-bold text-[#1F2937] mb-8">
//             PharmaTech 2026 Speakers
//           </h2>

//           <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
//             {speakersList.map((speaker, i) => (
//               <Link
//                 key={speaker.slug || i}
//                 to={`/speakers/${speaker.slug}`}
//                 className="group relative overflow-hidden block cursor-pointer
//                            transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
//               >
//                 <img
//                   src={speaker.image}
//                   alt={speaker.alt}
//                   className="w-full aspect-square object-cover
//                              transition-all duration-500 group-hover:scale-110 group-hover:grayscale"
//                 />

//                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

//                 <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
//                   <span className="bg-white/90 text-[#c9ab63] px-4 py-2 text-sm font-semibold">
//                     View Profile →
//                   </span>
//                 </div>

//                 <div className="absolute bottom-0 left-0 p-4 text-white w-full">
//                   <h3 className="text-xl font-semibold">{speaker.name}</h3>
//                   <p className="text-sm opacity-90">{speaker.title}</p>
//                   <p className="text-sm opacity-90">{speaker.type}</p>
//                 </div>
//               </Link>
//             ))}
//           </div>

//           <p className="text-sm text-[#4B5563] mt-6 text-center">
//             Additional speakers and session details will be announced shortly.
//           </p>
//         </div>

//         {/* ================= COMMITTEE STATIC ================= */}
//         <aside className="border-l pl-6">
//           <h3 className="text-xl font-semibold text-[#1F2937] mb-6 border-b pb-2">
//             Scientific Committee
//           </h3>

//           <div className="space-y-5">
//             <div className="pl-3 border-l-2 border-[#C9AB63]">
//               <h4 className="font-medium">Dr. John Smith</h4>
//               <p className="text-sm text-[#4B5563]">Harvard University</p>
//             </div>

//             <div className="pl-3 border-l-2 border-[#C9AB63]">
//               <h4 className="font-medium">Dr. Lisa Wang</h4>
//               <p className="text-sm text-[#4B5563]">MIT</p>
//             </div>
//           </div>
//         </aside>
//       </section>

//       <EndFooter />
//     </>
//   );
// };

// export default SpeakersPage;











import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { Link } from "react-router-dom";
import EndFooter from "../components/EndFooter";
import { Building2 } from "lucide-react";

const SpeakersPage: React.FC = () => {
  /* ================= STATIC DATA ================= */
//   const speakersData = [
//     {
//       id: 81,
//       name: "Speaker-1",
//       university: "jntuh",
//       imagePath:
//         "https://roboticsaisummit.com/uploads/speakersimages/1771928891424_uifaces-human-avatar__1_.jpg",
//       speakerType: "Keynote",
//       orderIndex: 1,
//       visible: true,
//       slug: "speaker1",
//     },
//     {
//       id: 85,
//       name: "Speaker-5",
//       university: "Anurag",
//       imagePath:
//         "https://roboticsaisummit.com/uploads/speakersimages/1771929257567_uifaces-human-avatar__5_.jpg",
//       speakerType: "Keynote",
//       orderIndex: 2,
//       visible: true,
//       slug: null,
//     },
//     {
//       id: 82,
//       name: "Speaker-2",
//       university: "OU",
//       imagePath:
//         "https://roboticsaisummit.com/uploads/speakersimages/1771928955726_uifaces-popular-avatar__2_.jpg",
//       speakerType: "Speaker",
//       orderIndex: 3,
//       visible: true,
//       slug: null,
//     },
//     {
//       id: 83,
//       name: "Speaker-3",
//       university: "Vaagdevi",
//       imagePath:
//         "https://roboticsaisummit.com/uploads/speakersimages/1771929006132_uifaces-popular-avatar__3_.jpg",
//       speakerType: "Speaker",
//       orderIndex: 4,
//       visible: true,
//       slug: null,
//     },
//   ];

  const speakersData = [
    {
      id: 81,
      name: "Speaker-1",
      university: "jntuh",
      imagePath:
        "https://roboticsaisummit.com/uploads/speakersimages/1771928891424_uifaces-human-avatar__1_.jpg",
      speakerType: "Keynote",
      orderIndex: 1,
      visible: true,
      slug: "speaker1",
    },
    {
      id: 85,
      name: "Speaker-5",
      university: "Anurag",
      imagePath:
        "https://roboticsaisummit.com/uploads/speakersimages/1771929257567_uifaces-human-avatar__5_.jpg",
      speakerType: "Keynote",
      orderIndex: 2,
      visible: true,
      slug: null,
    },
    {
      id: 82,
      name: "Speaker-2",
      university: "OU",
      imagePath:
        "https://roboticsaisummit.com/uploads/speakersimages/1771928955726_uifaces-popular-avatar__2_.jpg",
      speakerType: "Speaker",
      orderIndex: 3,
      visible: true,
      slug: null,
    },
    {
      id: 83,
      name: "Speaker-3",
      university: "Vaagdevi",
      imagePath:
        "https://roboticsaisummit.com/uploads/speakersimages/1771929006132_uifaces-popular-avatar__3_.jpg",
      speakerType: "Speaker",
      orderIndex: 4,
      visible: true,
      slug: null,
    },
    {
      id: 84,
      name: "Speaker-4",
      university: "SRU",
      imagePath:
        "https://roboticsaisummit.com/uploads/speakersimages/1771929224828_uifaces-human-avatar__4_.jpg",
      speakerType: "Speaker",
      orderIndex: 5,
      visible: true,
      slug: null,
    },
    {
      id: 86,
      name: "Speaker-6",
      university: "VIT",
      imagePath:
        "https://roboticsaisummit.com/uploads/speakersimages/1771929289486_uifaces-popular-avatar__6_.jpg",
      speakerType: "Speaker",
      orderIndex: 6,
      visible: true,
      slug: null,
    },
    {
      id: 87,
      name: "Speaker-7",
      university: "JNTUH",
      imagePath:
        "https://roboticsaisummit.com/uploads/speakersimages/1771929368381_uifaces-popular-avatar__7_.jpg",
      speakerType: "Speaker",
      orderIndex: 7,
      visible: true,
      slug: null,
    },
    {
      id: 88,
      name: "Speaker-8",
      university: "PRU",
      imagePath:
        "https://roboticsaisummit.com/uploads/speakersimages/1771929481532_uifaces-popular-avatar__8_.jpg",
      speakerType: "Speaker",
      orderIndex: 8,
      visible: true,
      slug: null,
    }
  ];
  /* ================= PREP ================= */
  const speakers = speakersData
    .filter((s) => s.visible)
    .sort((a, b) => a.orderIndex - b.orderIndex)
    .map((s) => {
      const slug =
        s.slug ||
        s.name.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "");
      return { ...s, slug };
    });

  /* ================= RESPONSIVE GRID ================= */
  const getCols = (w: number) => {
    if (w >= 1024) return 4;
    if (w >= 768) return 3;
    if (w >= 640) return 2;
    return 1;
  };

  const [columns, setColumns] = useState(
    typeof window !== "undefined" ? getCols(window.innerWidth) : 4
  );

  useEffect(() => {
    const onResize = () => setColumns(getCols(window.innerWidth));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  /* ================= UI ================= */
  return (
    <>
      <Header />

      <section className="max-w-[1400px] mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold text-center mb-12">
          PharmaTech 2026 Speakers
        </h2>

        <div
          className="grid gap-8"
          style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
        >
          {speakers.map((speaker) => (
            <Link key={speaker.slug} to={`/speakers/${speaker.slug}`} className="group block">
              <div
                className="bg-white border-4 border-black p-6 h-full transition hover:scale-102"
                style={{ boxShadow: "8px 8px 0px 0px black" }}
              >
                {/* IMAGE */}
                <div className="relative mb-4">
                  <img
                    src={speaker.imagePath}
                    alt={speaker.name}
                    className="w-full h-64 object-cover rounded-[5px]"
                  />

                  {/* LOGO */}
                  <div
                    className="absolute bottom-2 right-2 bg-white border-2 border-black rounded-[5px] p-2"
                    style={{ boxShadow: "4px 4px 0px 0px black" }}
                  >
                    <img
                      src="https://uhf.microsoft.com/images/microsoft/RE1Mu3b.png"
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                </div>

                {/* NAME */}
                <h3 className="text-lg font-medium mb-2 group-hover:text-blue-600">
                  {speaker.name}
                </h3>

                {/* ROLE */}
                <p className="text-sm text-gray-500 mb-2">
                  Executive Director | Head of Marketing Analytics
                </p>

                {/* BADGE */}
                <div className="inline-flex items-center border border-black px-2.5 py-0.5 text-sm font-semibold rounded-[2px] bg-orange-300">
                  <Building2 className="h-5 w-5 mr-2" />
                  {speaker.university}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <EndFooter />
    </>
  );
};

export default SpeakersPage;