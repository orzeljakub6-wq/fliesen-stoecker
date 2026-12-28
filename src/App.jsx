import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import SiteLayout from '@/components/layout/SiteLayout';
import Home from '@/pages/Home';
import Leistungen from '@/pages/Leistungen';
import ServiceDetail from '@/pages/ServiceDetail';
import Ausstellung from '@/pages/Ausstellung';
import UeberUns from '@/pages/UeberUns';
import Kontakt from '@/pages/Kontakt';
import LocalPage from '@/pages/LocalPage';
import LegalPage from '@/pages/LegalPage';
import NotFound from '@/pages/NotFound';
import SchoenerWohnenFliesen from '@/pages/SchoenerWohnenFliesen';

// Einzelpaket (`npm run build:swf`): enthält nur die SCHÖNER-WOHNEN-Seite für den gleichnamigen
// Unterordner. Alle anderen Links führen per normalem Seitenaufruf auf die bestehende Website.
const SWF_ONLY = import.meta.env.MODE === "swf";

function LeaveToMainSite() {
  useEffect(() => { window.location.reload(); }, []);
  return null;
}

function SwfApp() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/schoener-wohnen-fliesen" element={<SchoenerWohnenFliesen />} />
          <Route path="/schoener-wohnen-fliesen/index.html" element={<SchoenerWohnenFliesen />} />
        </Route>
        <Route path="*" element={<LeaveToMainSite />} />
      </Routes>
    </Router>
  )
}

// Rein statische Website: keine Anmeldung, kein Admin-Bereich, keine Datenbank.
function App() {
  if (SWF_ONLY) return <SwfApp />;
  return (
    <QueryClientProvider client={queryClientInstance}>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/leistungen" element={<Leistungen />} />
            <Route path="/leistungen/:slug" element={<ServiceDetail />} />
            <Route path="/ausstellung" element={<Ausstellung />} />
            <Route path="/ueber-uns" element={<UeberUns />} />
            <Route path="/kontakt" element={<Kontakt />} />
            <Route path="/fliesenleger-recklinghausen" element={<LocalPage cityKey="recklinghausen" />} />
            <Route path="/fliesenleger-herne" element={<LocalPage cityKey="herne" />} />
            <Route path="/fliesenleger-gelsenkirchen" element={<LocalPage cityKey="gelsenkirchen" />} />
            <Route path="/schoener-wohnen-fliesen" element={<SchoenerWohnenFliesen />} />
            <Route path="/impressum" element={<LegalPage kind="impressum" />} />
            <Route path="/datenschutz" element={<LegalPage kind="datenschutz" />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
      <Toaster />
    </QueryClientProvider>
  )
}

export default App