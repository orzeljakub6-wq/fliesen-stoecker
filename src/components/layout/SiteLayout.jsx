import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import NewsBanner from "./NewsBanner";
import Header from "./Header";
import Footer from "./Footer";
import MobileStickyBar from "./MobileStickyBar";

export default function SiteLayout() {
  const { pathname } = useLocation();
  return (
    <div id="top" className={`min-h-screen bg-bone text-anthracite ${pathname !== "/kontakt" ? "pb-16 md:pb-0" : ""}`}>
      <a href="#inhalt" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] btn-primary">Zum Inhalt springen</a>
      <NewsBanner />
      <Header />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}