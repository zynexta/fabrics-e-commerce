import { Suspense, lazy, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { StoreProvider, useStore } from './context/StoreContext';
import Header from './layouts/Header';
import Footer from './layouts/Footer';
import BagDrawer from './components/drawers/BagDrawer';
import WishlistDrawer from './components/drawers/WishlistDrawer';
import SearchOverlay from './components/drawers/SearchOverlay';
import QuickViewModal from './components/drawers/QuickViewModal';
import AccountModal from './components/drawers/AccountModal';
import HomePage from './pages/HomePage';
import CollectionPage from './pages/CollectionPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CheckoutPage from './pages/CheckoutPage';
import AccountPage from './pages/AccountPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import { AboutPage, ContactPage, PolicyPage, NotFoundPage } from './pages/EditorialPages';

const AdminApp = lazy(() => import('./admin/App'));

function SmoothScrollManager() {
  const { pathname } = useLocation();
  const lenisRef = useRef(null);
  const { isBagOpen, isWishlistOpen, isSearchOpen, isAccountOpen, quickViewProduct } = useStore();
  const anyOverlayOpen = Boolean(
    isBagOpen || isWishlistOpen || isSearchOpen || isAccountOpen || quickViewProduct
  );

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (anyOverlayOpen) lenis.stop();
    else lenis.start();
  }, [anyOverlayOpen]);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname]);

  return null;
}

const shippingSections = [
  {
    heading: 'Dispatch & Handling',
    body: 'Cut-to-length fabrics, laces, and linings are inspected, measured, and dispatched within 2–3 business days of order confirmation.',
  },
  {
    heading: 'Packaging Care',
    body: 'Delicate silks, organzas, and embroidered trims are wrapped in acid-free tissue and moisture-protected outer sleeves to preserve drape during transit.',
  },
];

const returnSections = [
  {
    heading: 'Cut-to-Order Textiles',
    body: 'Because fabrics, laces, and linings are cut to your requested meterage, returns are accepted only in the event of a manufacturing defect or dispatch discrepancy reported within 48 hours of delivery.',
  },
  {
    heading: 'Accessories & Notions',
    body: 'Unopened packs of pearls, buttons, beads, and tailoring tools may be exchanged within 7 days of receipt.',
  },
];

const privacySections = [
  {
    heading: 'Information We Collect',
    body: 'We collect only the contact and order details necessary to fulfill enquiries, prepare invoices, and coordinate delivery.',
  },
  {
    heading: 'Local Preferences',
    body: 'Your shopping bag and wishlist are stored locally in your browser for convenience and are never shared with third parties.',
  },
];

function StorefrontShell() {
  return (
    <>
      <SmoothScrollManager />
      <div className="min-h-screen flex flex-col bg-[#FCFAF7] text-[#292622]">
        <Header />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/collections/:category" element={<CollectionPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route
              path="/shipping-policy"
              element={<PolicyPage title="Shipping Policy" sections={shippingSections} />}
            />
            <Route
              path="/return-policy"
              element={<PolicyPage title="Returns & Exchanges" sections={returnSections} />}
            />
            <Route
              path="/privacy-policy"
              element={<PolicyPage title="Privacy Policy" sections={privacySections} />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
        <Footer />
        <BagDrawer />
        <WishlistDrawer />
        <SearchOverlay />
        <QuickViewModal />
        <AccountModal />
      </div>
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <BrowserRouter>
          <Routes>
            <Route
              path="/admin/*"
              element={
                <Suspense
                  fallback={
                    <div className="min-h-screen flex items-center justify-center bg-[#F7F6F3] text-xs uppercase tracking-[0.2em] text-[#282521]">
                      Loading Atelier Console...
                    </div>
                  }
                >
                  <AdminApp />
                </Suspense>
              }
            />
            <Route path="/*" element={<StorefrontShell />} />
          </Routes>
        </BrowserRouter>
      </StoreProvider>
    </MotionConfig>
  );
}
