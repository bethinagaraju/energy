
import React from 'react';
import Header from '../components/Header';
import { 
  MapPin, 
  Plane, 
  Car, 
  Hotel, 
  Camera, 
  Phone, 
  Mail, 
  Globe, 
  Star, 
  ExternalLink,
  CheckCircle2
} from 'lucide-react';
import VenueComponent from '../components/VenueComponent';
;


function VenueTravelPage() {
  return (
    <div>
      {/* <Header /> */}
      
      {/* --- 1. OLD BANNER (Restored) --- */}
      {/* <div className="bg-[#312e81] bg-[url('https://www.transparenttextures.com/patterns/dark-fish-skin.png')] text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Venue & Travel</h1>
          <p className="text-xl">Everything you need to know about attending AIMLR 2026 in Rome</p>
        </div>
      </div> */}

      <div className="py-0 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-16">

            {/* --- 2. OLD VENUE COMPONENT (Restored) --- */}
            {/* <div className="bg-gray-50 p-8 rounded-lg">
              <div className="flex items-start gap-4">
                <MapPin className="w-8 h-8 text-indigo-600 mt-1" />
                <div className="w-full">
                  <h2 className="text-3xl font-bold mb-6 text-gray-900">Conference Venue</h2>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-2xl font-semibold mb-4 text-indigo-900">Crowne Plaza - St. Peter's Rome</h3>
                      <p className="text-gray-700 mb-4">
                        Located in the heart of Rome, this prestigious hotel offers state-of-the-art conference facilities,
                        elegant accommodations, and easy access to Vatican City and historic Rome.
                      </p>
                      <div className="space-y-2 text-gray-600">
                        <p><strong>Address:</strong> Via Aurelia Antica, 415, 00165 Roma RM, Italy</p>
                        <p><strong>Phone:</strong> +39 06 6630 4000</p>
                        <p><strong>Email:</strong> info.rome@crowneplaza.com</p>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Location Map</h3>
                      <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                        <iframe
                          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2969.036!2d12.446!3d41.902!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132f6196f9928ebb%3A0xb90f770693656e38!2sCrowne%20Plaza%20Rome%20-%20St.%20Peter's!5e0!3m2!1sen!2sus!4v1703123456789!5m2!1sen!2sus"
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          allowFullScreen=""
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          title="Venue Map"
                        ></iframe>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}
            <VenueComponent />





            {/* --- 5. IMPROVED TRAVEL & VISA INFO --- */}
            <div className="grid md:grid-cols-2 gap-8">
               {/* Airport Info */}
               <div className="bg-gray-50 p-8 border border-gray-100">
                  <div className="flex items-start gap-4">
                    <Plane className="w-8 h-8 text-blue-600 mt-1" />
                    <div className="w-full">
                       <h3 className="text-2xl font-bold mb-4 text-gray-900">Nearest Airport</h3>
                       <p className="text-gray-700 mb-4">
                         <strong>Rome Fiumicino Airport (FCO)</strong> is approximately 30 km from the conference venue.
                       </p>
                       <ul className="space-y-3">
                         <TransportOption label="Taxi (Fixed Rate)" value="" time="" />
                         <TransportOption label="Leonardo Express" value="" time="" />
                         <TransportOption label="Bus Shuttle" value="" time="" />
                       </ul>
                      <p className="text-gray-600 mt-4 text-sm">Travel time and fares may vary depending on traffic and service provider.</p>
                    </div>
                    
                  </div>
               </div>

               {/* Local Transport */}
               <div className="bg-gray-50 p-8 border border-gray-100">
                  <div className="flex items-start gap-4">
                    <Car className="w-8 h-8 text-green-600 mt-1" />
                    <div className="w-full">
                       <h3 className="text-2xl font-bold mb-4 text-gray-900">Local Transport</h3>
                       <p className="text-gray-700 mb-4">
                         Rome offers excellent public transportation.
                       </p>
                       <ul className="space-y-3">
                         <TransportOption label="Metro/Bus Ticket" value="" time="" />
                         <TransportOption label="Roma Pass" value="" time="" />
                         <TransportOption label="Rideshare" value="" time="" />
                       </ul>
                       <p className="text-gray-600 mt-4 text-sm">Availability and fares depend on provider and duration.</p>
                    </div>
                  </div>
               </div>
            </div>

            {/* Visa Section */}
            <div className="bg-indigo-50 p-8 rounded-lg border border-indigo-100">
               <h2 className="text-2xl font-bold mb-6 text-center text-indigo-900">Visa & Support</h2>
               <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-indigo-800">Requirements</h3>
                    <ul className="space-y-2 text-gray-700">
                       <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-500"/> Visa on Arrival available for 169 countries</li>
                       <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-500"/> 30-day tourist visa: $35 USD</li>
                       <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-500"/> Valid passport with 6+ months validity</li>
                       <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-500"/> Return ticket required</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-indigo-800">Conference Support</h3>
                    <ul className="space-y-2 text-gray-700">
                       <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-indigo-500"/> Invitation letter provided upon request</li>
                       <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-indigo-500"/> Support hotline for visa assistance</li>
                    </ul>
                  </div>

                  <div className="md:col-span-2 flex justify-center">
                    <button className="mt-4 bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                      Request Invitation Letter
                    </button>
                  </div>
               </div>
            </div>


                        {/* --- 3. NEW HOTEL SUGGESTIONS (With Real Images) --- */}
            <div>
              <div className="flex items-start gap-4 mb-6">
                <Hotel className="w-8 h-8 text-purple-600 mt-1" />
                <div>
                  <h3 className="text-3xl font-bold text-gray-900">Hotel Suggestions</h3>
                  <p className="text-gray-600 mt-2">
                    We recommend these hotels near the venue. Mention "AIMLR 2026" for special rates.
                  </p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                 <HotelCard 
                    name="Crowne Plaza Rome"
                    stars={4}
                    image="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    distance="Conference Venue"
                    price="€€€"
                    tag="On-Site"
                 />
                 <HotelCard 
                    name="Hotel Degli Aranci"
                    stars={4}
                    image="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    distance="15 min walk"
                    price="€€"
                    tag="Quiet"
                 />
                 <HotelCard 
                    name="Hotel Mozart"
                    stars={3}
                    image="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    distance="20 min (Metro)"
                    price="€"
                    tag="City Center"
                 />
              </div>
            </div>



                        {/* --- 4. NEW ATTRACTIONS (With Real Images & Location) --- */}
            <div>
               <div className="flex items-start gap-4 mb-6">
                  <Camera className="w-8 h-8 text-pink-600 mt-1" />
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900">Explore Rome</h3>
                    <p className="text-gray-600 mt-2">Don't miss these iconic landmarks during your stay.</p>
                  </div>
               </div>

               <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <AttractionCard 
                    name="Vatican City"
                    location="0.8 km from Venue"
                    image="https://images.unsplash.com/photo-1531572753322-ad063cecc140?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  />
                  <AttractionCard 
                    name="The Colosseum"
                    location="4.5 km from Venue"
                    image="https://th.bing.com/th/id/R.22620bc7580ff093ce87facf219b34de?rik=ctnM8sLMUoAgLg&riu=http%3a%2f%2fwww.mostamazingwonders.com%2fwp-content%2fuploads%2f2014%2f06%2fRoman-Colosseum1.jpg%3f0cc007&ehk=3313Bf0SVYWKUN5T%2fwj%2b9PRLfWhl2izz6A0K0qAFaO0%3d&risl=&pid=ImgRaw&r=0"
                  />
                  <AttractionCard 
                    name="Trevi Fountain"
                    location="3.2 km from Venue"
                    image="https://images.unsplash.com/photo-1525874684015-58379d421a52?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  />
                  <AttractionCard 
                    name="Spanish Steps"
                    location="3.5 km from Venue"
                    image="https://images.unsplash.com/photo-1529154036614-a60975f5c760?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  />
               </div>
            </div>

          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto text-center mt-6 flex justify-center items-center px-4">
       
        <p className="text-sm text-gray-600 italic">
          <strong>NOTE:</strong> Venue details and transportation information are provided for general guidance only. Participants are advised to confirm arrangements independently.
        </p>
        
      </div>

      {/* <EndFooter /> */}
    </div>
  );
}

// --- SUB-COMPONENTS ---

function HotelCard({ name, stars, image, distance, price, tag }) {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-gray-800 shadow-sm">
          {tag}
        </div>
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-bold text-gray-900 text-lg">{name}</h3>
            <div className="flex text-yellow-400 mb-1">
              {[...Array(stars)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
            </div>
          </div>
          <span className="text-gray-400 text-xs font-medium border border-gray-200 px-2 py-1 rounded">{price}</span>
        </div>
        
        <div className="flex items-center gap-1 text-sm text-gray-500 mb-4">
          <MapPin className="w-3 h-3" />
          {distance}
        </div>
        
        <button className="w-full py-2 rounded-lg border border-indigo-600 text-indigo-600 font-semibold text-sm hover:bg-indigo-50 transition-colors">
          View Details
        </button>
      </div>
    </div>
  );
}

function AttractionCard({ name, location, image }) {
  return (
    <div
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
      className="group relative rounded-xl overflow-hidden h-64 sm:h-72 md:h-80 lg:h-96 shadow-md cursor-pointer bg-gray-100"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity z-10"></div>
      
      <div className="absolute bottom-0 left-0 p-5 text-white z-20 w-full bg-white/50">
        <h3 className="text-xl font-bold mb-1">{name}</h3>
        <div className="flex items-center gap-1 text-xs text-black">
          <MapPin className="w-3 h-3 text-red-500 fill-current" />
          {location}
        </div>
      </div>
    </div>
  );
}

function TransportOption({ label, value, time }) {
  return (
    <li className="flex justify-between items-center text-sm border-b border-gray-200 pb-2 last:border-0 last:pb-0">
      <span className="text-gray-600 font-medium">{label}</span>
      <div className="text-right">
        <span className="block text-gray-900 font-bold">{value}</span>
        <span className="block text-xs text-gray-500">{time}</span>
      </div>
    </li>
  );
}

export default VenueTravelPage;