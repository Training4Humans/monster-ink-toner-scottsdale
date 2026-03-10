

import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ReturnsPage from './pages/ReturnsPage';
import ManagedPrintPage from './pages/ManagedPrintPage';
import PrinterRepairPage from './pages/PrinterRepairPage';
import LeasingPlansPage from './pages/LeasingPlansPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import ShippingPolicyPage from './pages/ShippingPolicyPage';
import WorksheetPage from './pages/WorksheetPage';
import { SITE } from './businessConfig';

const ScrollToTop: React.FC = () => {
  return null; // handled by Header anchor links
};

const AppShell: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const onHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 150);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent right-click saving of images
  useEffect(() => {
    const blockImageContextMenu = (e: MouseEvent) => {
      if ((e.target as HTMLElement).tagName === 'IMG') {
        e.preventDefault();
      }
    };
    document.addEventListener('contextmenu', blockImageContextMenu);
    return () => document.removeEventListener('contextmenu', blockImageContextMenu);
  }, []);

  // On inner pages, always show the opaque white header
  const headerScrolled = !onHome || isScrolled;

  return (
    <div className="min-h-screen flex flex-col relative">
      <Header isScrolled={headerScrolled} />
      {SITE.multiPage ? (
        <Routes>
          <Route path="/" element={<HomePage />} />
          {SITE.pages.about && <Route path="/about" element={<AboutPage />} />}
          {SITE.pages.contact && <Route path="/contact" element={<ContactPage />} />}
          {SITE.pages.returns && <Route path="/returns" element={<ReturnsPage />} />}
          {SITE.pages.managedPrint && <Route path="/managed-print" element={<ManagedPrintPage />} />}
          {SITE.pages.printerRepair && <Route path="/printer-repair" element={<PrinterRepairPage />} />}
          {SITE.pages.leasingPlans && <Route path="/leasing-plans" element={<LeasingPlansPage />} />}
          {SITE.pages.privacyPolicy && <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />}
          {SITE.pages.shippingPolicy && <Route path="/shipping-policy" element={<ShippingPolicyPage />} />}
          {SITE.pages.worksheet && <Route path="/worksheet" element={<WorksheetPage />} />}
          {/* Fallback */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      ) : (
        <HomePage />
      )}
      <Footer />
    </div>
  );
};

const App: React.FC = () => (
  <BrowserRouter>
    <AppShell />
  </BrowserRouter>
);

export default App;
