import React from "react";
import { Outlet } from "react-router-dom";
import NewsBanner from "./NewsBanner";
import Header from "./Header";
import Footer from "./Footer";
import MobileStickyBar from "./MobileStickyBar";
import CookieBanner from "@/components/consent/CookieBanner";

export default function SiteLayout() {
  return (
    <div id="top" className="min-h-screen bg-bone text-anthracite">
      <a href="#inhalt" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] btn-primary">Zum Inhalt springen</a>
      <NewsBanner />
      <Header />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <MobileStickyBar />
      <CookieBanner />
    </div>
  );
}