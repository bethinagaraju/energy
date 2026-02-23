

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

/* =======================
   Types
======================= */
interface ScheduleItem {
  time: string;
  title: string;
  description: string;
  speaker: string | null;
  room: string | null;
}

interface ScheduleData {
  day1: ScheduleItem[];
  day2: ScheduleItem[];
  day3: ScheduleItem[];
}

/* =======================
   Schedule Data
======================= */
const scheduleData: ScheduleData = {
  day1: [
    {
      time: '08:00 - 09:00',
      title: 'Registration & Welcome Coffee',
      description:
        'Check-in, collect your conference materials, and meet fellow AI, ML, and robotics enthusiasts over coffee.',
      speaker: null,
      room: 'Lobby',
    },
    {
      time: '09:00 - 10:00',
      title: 'Keynote: The Dawn of Intelligent Systems',
      description:
        'An inspiring keynote on how Artificial Intelligence and Machine Learning are redefining industries and human potential.',
      speaker: 'Dr. Aris Thorne, Director of Global AI Research Institute',
      room: 'Main Hall',
    },
    {
      time: '10:00 - 11:30',
      title: 'Panel: The Future of Robotics and Automation',
      description:
        'Industry leaders discuss the role of robotics in transforming manufacturing, healthcare, and everyday life.',
      speaker: 'Moderated by Dr. Lena Hanson, Robotics Vision Lab',
      room: 'Conference Room 1',
    },
    {
      time: '11:30 - 12:00',
      title: 'Coffee & Networking Break',
      description:
        'Network with researchers, engineers, and entrepreneurs in the AI and robotics ecosystem.',
      speaker: null,
      room: 'Lobby',
    },
    {
      time: '12:00 - 13:30',
      title: 'Track 1: Deep Learning & Neural Network Innovations',
      description:
        'Explore cutting-edge models and frameworks driving today’s breakthroughs in AI applications.',
      speaker: 'Prof. Kenji Tanaka, Tokyo Institute of AI Research',
      room: 'Workshop Room A',
    },
    {
      time: '13:30 - 14:30',
      title: 'Networking Lunch',
      description:
        'Enjoy a buffet lunch while discussing ideas and collaborations.',
      speaker: null,
      room: 'Dining Hall',
    },
    {
      time: '14:30 - 16:00',
      title: 'Track 2: Robotics and Human-Machine Interaction',
      description:
        'A deep dive into adaptive robotics, motion planning, and the integration of human intuition in automation.',
      speaker: 'Dr. Isabella Rossi, Lead Robotics Scientist, RoboMind Labs',
      room: 'Workshop Room B',
    },
  ],
  day2: [],
  day3: [],
};

/* =======================
   Agenda Component
======================= */
const Agenda: React.FC = () => {
  const [activeDay, setActiveDay] = useState<number>(1);
  const themeColor = '#2e366c';

  /* Render Schedule */
//   const renderSchedule = (day: ScheduleItem[]) =>
//     day.map((item, index) => (
//       <div
//         key={index}
//         className="flex flex-col sm:flex-row border-t border-gray-200 py-3 max-w-3xl mx-auto"
//       >
//         <div className="w-full sm:w-1/4 pr-4 mb-2 sm:mb-0 sm:text-right">
//           <p className="font-bold text-base" style={{ color: themeColor }}>
//             {item.time}
//           </p>
//         </div>

//         <div className="w-full sm:w-3/4 pl-4 sm:border-l border-gray-200">
//           <h3
//             className="text-base font-bold text-gray-800"
//             style={{ fontFamily: "'Manrope', sans-serif" }}
//           >
//             {item.title}
//           </h3>


//           {item.room && (
//             <div className="mt-2 text-sm text-gray-500">
//               <strong>Room:</strong> {item.room}
//             </div>
//           )}
//         </div>
//       </div>
//     ));
const renderSchedule = (day: ScheduleItem[]) =>
  day.map((item, index) => (
    <div
      key={index}
      className="flex items-start gap-5 sm:gap-6 border-t border-gray-200 py-4 max-w-3xl mx-auto"
    >
      {/* Time – fixed width / right-aligned */}
      <div className="flex-shrink-0 w-28 sm:w-32 text-right">
        <p
          className="font-bold text-base sm:text-lg"
          style={{ color: themeColor }}
        >
          {item.time}
        </p>
      </div>

      {/* Vertical line separator (optional but looks nice) */}
      <div className="hidden sm:block w-px bg-gray-200 self-stretch" />

      {/* Session content */}
      <div className="flex-1 min-w-0">
        <h3
          className="text-base sm:text-lg font-bold text-gray-800"
          style={{ fontFamily: "'Manrope', sans-serif" }}
        >
          {item.title}
        </h3>

        {item.room && (
          <div className="mt-1 text-sm text-gray-600">
            <strong>Room:</strong> {item.room}
          </div>
        )}
      </div>
    </div>
  ));
  /* Coming Soon UI */
  const ComingSoon = ({ day }: { day: number }) => (
    <div className="text-center py-20">
      <h2
        className="text-2xl md:text-3xl font-bold mb-4"
        style={{ color: themeColor, fontFamily: "'Manrope', sans-serif" }}
      >
        Day {day} Agenda
      </h2>
      <p className="text-gray-600 text-lg">
        Coming soon. Stay tuned for exciting sessions and speakers!
      </p>
    </div>
  );

  return (
    <section id="agenda-section" className="bg-white py-2 px-4 mt-24">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h1
          className="text-2xl md:text-4xl font-bold text-center mb-4"
          style={{ fontFamily: "'Manrope', sans-serif", color: themeColor }}
        >
          CONFERENCE AGENDA
        </h1>

        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Experience three days of inspiring keynotes, hands-on workshops, and
          cutting-edge innovations in AI, ML, and Robotics.
        </p>

        {/* Day Tabs */}
        <div className="flex justify-center mb-10 gap-2 p-1 bg-gray-100 max-w-sm mx-auto rounded-full">
          {[1, 2, 3].map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`w-full px-5 py-3 text-sm sm:text-base font-bold rounded-full transition-all ${
                activeDay === day
                  ? 'text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-200'
              }`}
              style={{
                backgroundColor: activeDay === day ? themeColor : '',
              }}
            >
              Day {day}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="transition-opacity duration-500">
          {activeDay === 1 && renderSchedule(scheduleData.day1)}
          {activeDay === 2 && <ComingSoon day={2} />}
          {activeDay === 3 && <ComingSoon day={3} />}
        </div>

        <p className="text-gray-600 mt-8 max-w-2xl text-center mx-auto">
          The agenda is subject to change. More sessions and speakers will be
          announced soon.
        </p>

        {/* Register Button */}
        <div className="flex justify-center mt-10">
          <Link
            to="/register"
            className="bg-[#2e366c] hover:bg-[#4967a0] text-white px-6 py-2 font-semibold text-sm transition-colors"
          >
            Register Now
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Agenda;
