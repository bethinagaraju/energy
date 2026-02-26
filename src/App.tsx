import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Exhibition from './pages/Exhibition';
import Conference from './pages/Conference';
import Sponsorship from './pages/Sponsorship';
import Visit from './pages/Visit';
import Media from './pages/Media';
import StrategicAdvisoryCommittee from './pages/conference/StrategicAdvisoryCommittee';
import StrategicConference from './pages/conference/StrategicConference';
import StrategicConferenceAgenda from './pages/conference/StrategicConferenceAgenda';
import TechnicalCommittee from './pages/conference/TechnicalCommittee';
import TechnicalConference from './pages/conference/TechnicalConference';
import WomenInElectricity from './pages/conference/WomenInElectricity';
import CEORoundtables from './pages/conference/CEORoundtables';
import MediaAndAssociationPartners from './pages/media/MediaAndAssociationPartners';
import MediaOpportunities from './pages/media/MediaOpportunities';
import NewsAndInsights from './pages/media/NewsAndInsights';
import BES2026Highlights from './pages/media/BES2026Highlights';
import DelegateRegistration from './pages/forms/DelegateRegistration';
// App.css is imported in main.tsx to control stylesheet load order
import AboutTheCall from './pages/AboutTheCall';
import AboutTheCallPage from './pages/AboutTheCallPage';
import CallForPapersPage from './pages/CallForPapersPage';
import CallForPostersPage from './pages/CallForPostersPage';
import CallForSpeakersPage from './pages/CallForSpeakersPage';
import CallForReviewersPage from './pages/CallForReviewersPage';
import ScrollbarPage from './pages/ScrollbarPage';
import ScrollSchedule from './pages/ScrollSchedule';
import ScrollVenuePage from './pages/ScrollVenuePage';
import ComboKeyDatesAndVenue from './pages/ComboKeyDatesAndVenue';
import ConferenceGuidelines from './components/ConferenceGuidelines';
import ScrollGuidelines from './pages/ScrollGuidelines';
import ScrollFaq from './pages/ScrollFaq';
import ScrollCommiteePage from './pages/ScrollCommiteePage';
import SpeakersPage from './pages/SpeakersPage';
import AbstractSubmissionPage from './pages/AbstractSubmissionPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/exhibition" element={<Exhibition />} />
      <Route path="/conference" element={<Conference />} />
      <Route path="/conference/strategic-advisory-committee" element={<StrategicAdvisoryCommittee />} />
      <Route path="/conference/strategic-conference" element={<StrategicConference />} />
      <Route path="/conference/strategic-conference-agenda" element={<StrategicConferenceAgenda />} />
      <Route path="/conference/technical-committee" element={<TechnicalCommittee />} />
      <Route path="/conference/technical-conference" element={<TechnicalConference />} />
      <Route path="/conference/women-in-electricity" element={<WomenInElectricity />} />
      <Route path="/conference/ceo-roundtables" element={<CEORoundtables />} />
      <Route path="/sponsorship" element={<Sponsorship />} />
      <Route path="/visit" element={<Visit />} />
      <Route path="/media" element={<Media />} />
      <Route path="/media/2026-media-and-association-partners" element={<MediaAndAssociationPartners />} />
      <Route path="/media/media-opportunities" element={<MediaOpportunities />} />
      <Route path="/media/news-and-insights" element={<NewsAndInsights />} />
      <Route path="/media/bes-2026-highlights" element={<BES2026Highlights />} />
      <Route path="/forms/delegate-registration" element={<DelegateRegistration />} />

      
          <Route path='/call-for-abstract' element={<AboutTheCallPage/>} />
          <Route path='/call-for-papers' element={<CallForPapersPage />} />
          <Route path='/call-for-posters' element={<CallForPostersPage />} />
          <Route path='/call-for-speakers' element={<CallForSpeakersPage />} />
          <Route path='/call-for-reviewers' element={<CallForReviewersPage />} />



          <Route path='/sessions' element={<ScrollbarPage />} />

          <Route path='/schedule' element={<ScrollSchedule />} />
          <Route path='/venue' element={<ScrollVenuePage />} />
          <Route path='/important-dates' element={<ComboKeyDatesAndVenue />} />
          <Route path='/guidelines' element={<ScrollGuidelines />} />

          <Route path='/faq' element={<ScrollFaq />} />

          <Route path='/committee' element={<ScrollCommiteePage/>} />

          <Route path='/speakers' element={<SpeakersPage/>} />

          <Route path='/AbstractSubmission' element={<AbstractSubmissionPage />} />
      {/* Add more routes as needed */}
    </Routes>
  );
}

export default App;
