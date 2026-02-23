
import React from 'react';
import { 
  Calendar, Clock, MapPin, FileText, Globe, MonitorPlay, 
  CheckCircle2, ArrowRight, Download, BookOpen, Users, Presentation 
} from 'lucide-react';
import Agenda from '../components/Agenda';
import ConferenceActivities from '../components/ConferenceActivities';


// Removed Header and EndFooter imports because this is now an inner component
// If you need the Agenda component, ensure the path '../components/Agenda' is correct

const ProgramSchedulePage: React.FC = () => {
  return (
    // CHANGED: Removed 'min-h-screen', 'bg-gray-50', and 'text-gray-800' (inherited from parent)
    // CHANGED: Added 'w-full' to ensure it fills the parent column
    <div className="w-full font-sans text-gray-800">

      {/* Hero Section */}
      {/* CHANGED: Removed global container classes. Adjusted padding to fit the box better. */}


      {/* Content Sections */}
      {/* CHANGED: Removed 'container mx-auto'. Reduced py-16 to py-4. */}
      <div className="w-full space-y-8">

        {/* 1. Program Overview */}


        {/* 2. Agenda Component */}
        <section id="agenda">
             <Agenda />
        </section>

        {/* Grid Layout for Workshops & Tutorials */}
 


        <ConferenceActivities />

        {/* 7 & 8. PDF Download & Timezone */}
        {/* <div className="grid lg:grid-cols-2 gap-6">
          <section className="bg-indigo-600 rounded-xl p-6 text-white shadow-lg shadow-indigo-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-5 h-5 text-indigo-200" />
                <h2 className="text-lg font-bold">Program at a Glance</h2>
              </div>
              <p className="text-indigo-100 text-sm mb-4">
                Download the condensed version of the schedule with floor maps.
              </p>
            </div>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white text-indigo-700 font-semibold rounded-lg hover:bg-indigo-50 transition text-sm">
              <Download className="w-4 h-4" />
              Download Schedule PDF
            </button>
          </section>

          <section className="bg-slate-800 rounded-xl p-6 text-white shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-5 h-5 text-blue-400" />
                <h2 className="text-lg font-bold">Time Zone</h2>
              </div>
              <p className="text-slate-300 text-sm mb-4">
                All times are in <strong>Central European Time (CET)</strong>.
              </p>
            </div>
            <div className="px-3 py-2 bg-slate-700/50 rounded text-center text-sm text-slate-300 border border-slate-600">
              Current Time: <span className="text-white font-mono font-bold">14:00 CET</span>
            </div>
          </section>
        </div> */}

      </div>
    </div>
  );
}

export default ProgramSchedulePage;