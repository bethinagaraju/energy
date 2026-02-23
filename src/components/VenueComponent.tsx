
import React from 'react';
import { MapPin, Phone, Mail, ExternalLink, Navigation } from 'lucide-react';

function VenueComponent() {
  return (
    <div className="mt-24 overflow-hidden transition-all duration-300 font-sans">
      
      {/* --------------------------------------------------
         TOP SECTION: TEXT CONTENT
      -------------------------------------------------- */}
      <div className="p-6 lg:p-8">
        
        {/* Badge & Title */}
        <div className="flex flex-col md:flex-row md:justify-between gap-4 mb-6">
          <div>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide inline-block mb-3">
              Official Venue
            </span>
            <h3 className="text-3xl font-bold text-indigo-900">
              Crowne Plaza Rome – St. Peter’s, Rome, Italy
            </h3>
          </div>
          
          {/* Action Buttons */}
          {/* <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100 text-sm whitespace-nowrap">
              <Navigation className="w-4 h-4" /> Get Directions
            </button>
            <button className="flex items-center gap-2 border border-gray-200 text-gray-700 px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-50 hover:text-indigo-600 transition-colors text-sm whitespace-nowrap">
              <ExternalLink className="w-4 h-4" /> Visit Website
            </button>
          </div> */}
        </div>



        {/* Info Section */}
        <style>{`
          .venue-info-grid {
            display: grid !important;
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
            align-items: center;
          }
          @media (min-width: 640px) {
            .venue-info-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media (min-width: 1024px) {
            .venue-info-grid {
              grid-template-columns: repeat(3, 1fr) !important;
            }
          }
        `}</style>

        <div className="mb-8 venue-info-grid">

          <div className="flex items-center gap-2 w-full bg-gray-50 rounded-xl border border-gray-200 hover:shadow-md transition p-0">
            <div className="p-3">
              <MapPin className="w-6 h-6 text-indigo-600" />
            </div>
            <p className="text-gray-800 text-sm font-medium">
              Crowne Plaza Rome, Italy
            </p>
          </div>

          <div className="flex items-center gap-2 w-full p-0">
            <a
              href="https://www.google.com/maps?q=Crowne+Plaza+Rome+St+Peter's+Rome+Italy"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center bg-indigo-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100 text-sm whitespace-nowrap w-full"
            >
              <Navigation className="w-4 h-4" /> Get Directions
            </a>
          </div>

          <div className="flex items-center gap-2 w-full bg-gray-50 rounded-xl border border-gray-200 hover:shadow-md transition p-0">
            <div className="p-3">
              <ExternalLink className="w-5 h-5 text-indigo-600" />
            </div>
            <a
              href="mailto:info.rome@crowneplaza.com"
              className="text-gray-800 text-sm font-medium hover:text-indigo-600 transition-colors break-all"
            >
              Visit Website
            </a>
          </div>

        </div>

        {/* Important Note */}
        {/* <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex flex-col sm:flex-row gap-4 sm:items-center mb-4">
          <div className="shrink-0 text-amber-900 font-bold text-sm uppercase flex items-center gap-2">
            Important Note:
          </div>
          <div className="text-sm text-amber-800 opacity-90 border-l-0 sm:border-l-2 border-amber-200 sm:pl-4">
            Please mention <strong>"Magnus Group"</strong> when contacting reception. Hotel staff only provide general room info, not conference details.
          </div>
        </div> */}

        {/* Additional Conference Info */}
        {/* <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <p className="text-sm text-blue-900 leading-relaxed">
            <strong>Conference Dates:</strong> July 28-30, 2026.<br /><br />
            The Hotel staff will only provide general information about the hotel and guest rooms; and are not responsible for any specific details about the conference. <br /><br />
            Please mention the conference name, dates along with the organizer “Magnus Group”, if you wish to contact the hotel reception.
          </p>
        </div> */}

      </div>

      {/* --------------------------------------------------
         MAP SECTION
      -------------------------------------------------- */}


      <div className="w-full h-95 bg-gray-100 relative border-t border-gray-200">
  <iframe
    title="Venue Map"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    loading="lazy"
    allowFullScreen
    referrerPolicy="no-referrer-when-downgrade"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2970.1927616323837!2d12.423528374610969!3d41.88871136475198!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132f5fe8b4bf70cd%3A0x586cc964285c08da!2sCrowne%20Plaza%20Rome%20-%20St.%20Peter&#39;s%20by%20IHG!5e0!3m2!1sen!2sin!4v1765214827132!5m2!1sen!2sin"
    className="w-full h-full object-cover"
  ></iframe>

  {/* Overlay Button */}
  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-md border border-gray-200 text-xs font-bold text-gray-700 flex items-center gap-2 pointer-events-none">
    <MapPin className="w-3 h-3 text-red-500" />
    Live Map View
  </div>
</div>


    </div>
  );
}

export default VenueComponent;
