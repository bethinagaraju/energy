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
import './App.css';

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
      {/* Add more routes as needed */}
    </Routes>
  );
}

export default App;
