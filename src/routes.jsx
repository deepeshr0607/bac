import { Routes, Route } from 'react-router-dom';
import Start from './pages/Start';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Properties from './pages/Properties';
import Professionals from './pages/Professionals';
import Services from './pages/Services';
import Settings from './pages/Settings';
import PostProperty from './pages/PostProperty';
import PropertyDetails from './pages/PropertyDetails';
import EditProfessionalProfile from './pages/EditProfessionalProfile';
import SavedProperties from './pages/SavedProperties';
import UnderConstruction from './pages/UnderConstruction';
import Messages from './pages/Messages';
import PropertyLeads from './pages/PropertyLeads';
import ProfessionalDetails from './pages/ProfessionalDetails';
import NewsArticle from './pages/NewsArticle';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Start />} />
      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/properties" element={<Properties />} />
      <Route path="/professionals" element={<Professionals />} />
      <Route path="/services" element={<Services />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/post-property" element={<PostProperty />} />
      <Route path="/property/:id" element={<PropertyDetails />} />
      <Route path="/edit-professional-profile" element={<EditProfessionalProfile />} />
      <Route path="/saved-properties" element={<SavedProperties />} />
      <Route path="/manage-listing" element={<UnderConstruction />} />
      <Route path="/property-leads" element={<PropertyLeads />} />
      <Route path="/messages" element={<Messages />} />
      <Route path="/professional/:id" element={<ProfessionalDetails />} />
      <Route path="/news/:slug" element={<NewsArticle />} />
      <Route path="/profile" element={<UnderConstruction />} />
      <Route path="*" element={<UnderConstruction />} />
    </Routes>
  );
}
