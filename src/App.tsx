import { Routes, Route } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import HomePage from '@/pages/HomePage';
import ServicesPage from '@/pages/ServicesPage';
import ServiceAreasPage from '@/pages/ServiceAreasPage';
import AboutPage from '@/pages/AboutPage';
import ContactPage from '@/pages/ContactPage';
import FaqsPage from '@/pages/FaqsPage';
import NotFoundPage from '@/pages/NotFoundPage';
import DynamicRoutePage from '@/pages/DynamicRoutePage';

import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { business } from '@/data/business';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col pb-16 md:pb-0">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      
      {/* Sticky Mobile Call Bar featuring 334-848-0075 on EVERY page */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-navy-100 bg-white/95 px-4 py-2.5 shadow-2xl backdrop-blur-md md:hidden">
        <div className="flex items-center justify-between gap-3">
          <a
            href={`tel:${business.phoneRaw}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-electric-500 py-3 text-sm font-bold text-navy-950 shadow-md transition active:scale-95"
            aria-label={`Call Bausley Electrical Services at ${business.phone}`}
          >
            <Phone className="h-4 w-4" />
            <span>Call {business.phone}</span>
          </a>
          <Link
            to="/contact"
            className="rounded-xl border border-navy-200 bg-navy-50 px-4 py-3 text-xs font-bold uppercase tracking-wider text-navy-900 transition hover:bg-navy-100"
          >
            Quote
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/service-areas" element={<ServiceAreasPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faqs" element={<FaqsPage />} />
          <Route path="/:slug" element={<DynamicRoutePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </>
  );
}
