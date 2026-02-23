
import React from "react";
import { ScrollText } from "lucide-react";
import { Link } from "react-router-dom";

// ---------------- DATA ----------------

const committeeMembers = [
  { name: "Prof. Yanda Li", affiliation: "Tsinghua University, China" },
  { name: "Prof. Felisa Baynes-Ross", affiliation: "Yale University, USA" },
  { name: "Prof. Athanasios Paschalis", affiliation: "Imperial College London, UK" },
  { name: "Dr. Michael Cafarella", affiliation: "Massachusetts Institute of Technology, USA" },
  { name: "Dr. f. Jan Rosell", affiliation: "Shanghai Jiao Tong University, China" },
  { name: "LIU, Yurong", affiliation: "Southeast University, China" },
];

// ---------------- PAGE ----------------

function CommitteePage() {
  return (
    <div className="font-sans text-gray-800">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl py-12">

        <Section icon={<ScrollText />} title="Committee Members">
          <CommitteeList members={committeeMembers} />
        </Section>

        <div className="text-center mt-16">
          <Link
            to="/contact"
            className="inline-block bg-[#2e376c] hover:bg-[#1f254b] text-white font-bold py-3 px-8 transition-colors duration-300"
          >
            Register for Committee
          </Link>
        </div>

      </div>

    </div>
  );
}

// ---------------- COMPONENTS ----------------

const Section = ({ icon, title, children }) => (
  <section className="scroll-mt-20">
    <div className="flex items-center gap-3 mb-8 border-b border-slate-200 pb-4">
      <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
        {icon}
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
        {title}
      </h2>
    </div>
    {children}
  </section>
);

const CommitteeList = ({ members }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8 text-sm md:text-base">
    {members.map((member, index) => (
      <div key={index} className="text-slate-700 leading-relaxed">
        <span className="font-medium text-slate-900">
          {member.name}
        </span>
        <span className="mx-2 text-slate-400">|</span>
        <span>{member.affiliation}</span>
      </div>
    ))}
  </div>
);

export default CommitteePage;
