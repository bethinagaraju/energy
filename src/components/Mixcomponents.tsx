
// import React from "react";
// import { useConference } from "../contexts/ConferenceContext";
// import { Link } from "react-router-dom";

// function Mixcomponents() {
//   const { data, loading, error } = useConference();

//   if (loading) {
//     return (
//       <section className="max-w-[1400px] mx-auto px-6 py-16 pt-2">
//         <h2 className="text-3xl font-semibold text-center mb-12 text-[#111]">
//           PharmaTech 2026 SPEAKERS
//         </h2>
//         <div className="text-center">Loading speakers...</div>
//       </section>
//     );
//   }

//   if (error) {
//     return (
//       <section className="max-w-[1400px] mx-auto px-6 py-16 pt-2">
//         <h2 className="text-3xl font-semibold text-center mb-12 text-[#111]">
//           PharmaTech 2026 SPEAKERS
//         </h2>
//         <div className="text-center text-red-500">Error loading speakers: {error}</div>
//       </section>
//     );
//   }

//   const speakers = data?.speakers?.map((speaker) => ({
//     image: speaker.imagePath,
//     alt: `${speaker.name} – ${speaker.speakerType} Speaker at PharmaTech 2026 | ${speaker.university}`,
//     name: speaker.name,
//     title: speaker.university,
//     company: "",
//     type: speaker.speakerType,
//     slug: speaker.slug,
//   })) || [];

//   return (
//     <section className="max-w-[1400px] mx-auto px-6 py-16 pt-2">
//       {/* Heading */}
//       <h2 className="text-3xl font-semibold text-center mb-12 text-[#111]">
//         PharmaTech 2026 SPEAKERS
//       </h2>

//       {/* Speakers Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
//         {speakers.map((speaker, idx) => (


//           <Link
//   key={speaker.slug || idx}
//   to={`/speakers/${speaker.slug}`}
//   className="relative group overflow-hidden block cursor-pointer
//              transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
// >
//   <img
//     src={speaker.image}
//     alt={speaker.alt}
//     className="w-full h-[300px] object-cover
//                transition-all duration-300 group-hover:scale-110 group-hover:grayscale"
//   />

//   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

//   {/* View profile indicator */}
//   <div className="absolute inset-0 flex items-center justify-center 
//                   opacity-0 group-hover:opacity-100 transition duration-300">
//     <span className="bg-white/90 text-[#c9ab63] px-4 py-2 text-sm font-semibold">
//       View Profile →
//     </span>
//   </div>

//   <div className="absolute bottom-0 left-0 p-4 text-white">
//     <h3 className="text-xl font-semibold leading-tight">{speaker.name}</h3>
//     <p className="text-sm opacity-90">{speaker.title}</p>
//     <p className="text-sm opacity-90">{speaker.type}</p>
//   </div>
// </Link>

//         ))}
//       </div>

//       {/* View All */}
//       <div className="text-center mt-14">
//         <a
//           href="/speakers"
//           className="inline-block text-white font-semibold tracking-wide px-8 py-4 text-sm  transition"
//           style={{ backgroundImage: "linear-gradient(90deg, rgba(201, 170, 99, 0.99) 0%, rgba(201, 170, 99, 0.94) 39%, rgba(201, 170, 99, 0.77) 100%, rgba(201, 170, 99, 0.95) 65%)" }}
//         >
//           View All Speakers
//         </a>


                  
//       </div>

      
//     </section>
//   );
// }

// export default Mixcomponents;








import { Building2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Mixcomponents() {
  /* ================= STATIC DATA ================= */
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
    .map((speaker) => {
      const generatedSlug =
        speaker.slug ||
        speaker.name
          ?.toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^\w-]/g, "");

      return {
        ...speaker,
        slug: generatedSlug,
      };
    });

    // determine number of columns based on viewport width (inline JS-driven)
    const getCols = (w) => {
      if (w >= 1024) return 4; // desktop
      if (w >= 768) return 3; // tablet landscape
      if (w >= 640) return 2; // small tablet
      return 1; // mobile
    };

    const [columns, setColumns] = useState(() =>
      typeof window !== "undefined" ? getCols(window.innerWidth) : 4
    );

    useEffect(() => {
      const onResize = () => setColumns(getCols(window.innerWidth));
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }, []);

  /* ================= UI ================= */
  return (
    <section
      className="max-w-[1400px] mx-auto px-6 py-16 pt-2"
      style={{ maxWidth: "1400px", margin: "0 auto", overflow: "hidden" }}
    >
      <h2 className="text-3xl font-semibold text-center mb-12 text-[#111]">
        PharmaTech 2026 SPEAKERS
      </h2>

      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8"
        style={{ gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: "2rem" }}
      >
        {speakers.map((speaker) => (
        

<Link
  key={speaker.slug}
  to={`/speakers/${speaker.slug}`}
  className="group block"
>
  <div
    className="bg-white border-4 border-black p-6 h-full
               transition-all hover:scale-102"
    style={{ boxShadow: "8px 8px 0px 0px black" }}
  >
    {/* IMAGE */}
    <div className="relative mb-4">
      <img
        src={speaker.imagePath || "/default-speaker.jpg"}
        alt={speaker.name}
        onError={(e) => (e.target.src = "/default-speaker.jpg")}
        className="w-full h-64 object-cover rounded-[5px]"
      />

      {/* LOGO */}
      <div
        className="absolute bottom-2 right-2 bg-white border-2 border-black rounded-[5px] p-2"
        style={{ boxShadow: "4px 4px 0px 0px black" }}
      >
        <img
          src="https://uhf.microsoft.com/images/microsoft/RE1Mu3b.png"
          alt="company"
          className="w-10 h-10 object-contain"
        />
      </div>
    </div>

    {/* NAME */}
    <h3 className="text-lg font-medium mb-2 group-hover:text-blue-600 transition-colors">
      {speaker.name}
    </h3>

    {/* ROLE */}
    <p className="text-sm text-gray-500 mb-2 line-clamp-2">
      Executive Director | Head of Marketing Analytics
    </p>

    {/* COMPANY BADGE */}
    <div className="inline-flex items-center border border-black px-2.5 py-0.5 text-sm font-semibold rounded-[2px] bg-orange-300 text-black">
      <Building2 className="h-5 w-5 mr-2" /> {speaker.university}
    </div>
  </div>
</Link>



        ))}
      </div>

      <div className="text-center mt-14">
        <Link
          to="/speakers"
          className="inline-block text-white font-semibold tracking-wide px-8 py-4 text-sm transition"
        //   style={{
        //     backgroundImage:
        //       "linear-gradient(90deg, rgba(201,170,99,0.99) 0%, rgba(201,170,99,0.94) 39%, rgba(201,170,99,0.77) 100%, rgba(201,170,99,0.95) 65%)",
        //   }}
        style={{
  backgroundImage:
    "linear-gradient(90deg, rgba(112,164,65,0.99) 0%, rgba(111, 164, 65, 0.74) 39%, rgba(111, 164, 65, 0.48) 100%, rgba(111, 164, 65, 0.22) 65%)",
}}
        >
          View All Speakers
        </Link>
      </div>
    </section>
  );
}

export default Mixcomponents;