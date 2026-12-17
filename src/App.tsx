import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SalonProvider } from './context/SalonContext';
import { SeoManager } from './components/SeoManager';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { DiscountModal } from './components/DiscountModal';
import { CookieBanner } from './components/CookieBanner';

import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { BookingPage } from './pages/BookingPage';
import { BridalPage } from './pages/BridalPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { GalleryPage } from './pages/GalleryPage';
import { TeamPage } from './pages/TeamPage';
import { PackagesPage } from './pages/PackagesPage';
import { GiftCardsPage } from './pages/GiftCardsPage';
import { ShopPage } from './pages/ShopPage';
import { AcademyPage } from './pages/AcademyPage';
import { AboutPage } from './pages/AboutPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { BlogPage } from './pages/BlogPage';
import { ToolsPage } from './pages/ToolsPage';
import { FaqPage } from './pages/FaqPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <SalonProvider>
        <SeoManager />
        <div className="min-h-screen flex flex-col bg-[#FBF4EE] text-[#2F2421]">
          <CookieBanner />
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/book" element={<BookingPage />} />
              <Route path="/bridal" element={<BridalPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/team/:slug" element={<TeamPage />} />
              <Route path="/packages" element={<PackagesPage />} />
              <Route path="/gift-cards" element={<GiftCardsPage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/academy" element={<AcademyPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/reviews" element={<ReviewsPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPage />} />
              <Route path="/tools" element={<ToolsPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/legal" element={<LegalPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <FloatingActions />
          <DiscountModal />
        </div>
      </SalonProvider>
    </BrowserRouter>
  );
}
