import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, User, Heart, ShoppingBag, Menu, X, ChevronDown, ArrowRight, LogOut, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { primaryCategories, getCategoryBySlug } from '../data/categories';
import { useStore } from '../context/StoreContext';

const navCategories = ['fabrics', 'laces', 'accessories'];
const ADMIN_URL = import.meta.env.VITE_ADMIN_URL || 'http://localhost:5174/admin';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileCat, setExpandedMobileCat] = useState('fabrics');
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const {
    user,
    logoutCustomer,
    bagCount,
    wishlist,
    setIsBagOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
  } = useStore();

  const isAdmin = Boolean(user && ['staff', 'super_admin'].includes(user.role));
  const firstName = user?.name ? user.name.trim().split(' ')[0] : '';

  useEffect(() => {
    const onDocClick = (e) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActiveMegaMenu(null);
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const activeCategoryObj = activeMegaMenu ? getCategoryBySlug(activeMegaMenu) : null;
  const liningCategory = getCategoryBySlug('lining');

  return (
    <>
    <header
      className="sticky top-0 z-40 w-full"
      onMouseLeave={() => setActiveMegaMenu(null)}
    >
      {/* Announcement Bar (Desktop & Tablet only) */}
      {siteConfig.announcement.enabled && (
        <div className="hidden md:block bg-[#48101D] text-[#FCFAF7] text-[10.5px] sm:text-xs tracking-[0.12em] uppercase py-2 px-4 text-center">
          <Link
            to={siteConfig.announcement.link}
            className="hover:text-[#B89A68] transition-colors inline-block"
          >
            {siteConfig.announcement.text}
          </Link>
        </div>
      )}

      {/* Main Header Bar */}
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#FCFAF7]/95 backdrop-blur-md border-[#292622]/12 py-2.5'
            : 'bg-[#FCFAF7] border-[#E9DFD1] py-3 lg:py-3.5'
        }`}
      >
        {/* =================================================================
            MOBILE HEADER (< 768px): Exact Reference Layout + Burgundy Logo
           ================================================================= */}
        <div className="md:hidden px-3 min-[375px]:px-4 min-h-[64px] flex items-center justify-between gap-2">
          {/* Left: Burgundy Hamburger + Vertical Separator + Burgundy Logo */}
          <div className="flex items-center gap-2 min-[375px]:gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="w-9 h-10 -ml-1 flex items-center justify-center text-[#651728] active:scale-95 transition-transform shrink-0"
            >
              <Menu className="w-5 h-5 stroke-[2]" />
            </button>

            <span className="h-6 w-px bg-[#D7C9B8] shrink-0" aria-hidden="true" />

            <Link to="/" className="flex items-center gap-1.5 min-[375px]:gap-2 min-w-0 shrink">
              <img
                src="/images/logo-emblem-burgundy.png"
                alt=""
                className="h-9 min-[375px]:h-10 w-auto object-contain shrink-0"
              />
              <img
                src="/images/logo-text.png"
                alt={`${siteConfig.brandName} ${siteConfig.brandSubtitle}`}
                className="h-[18px] min-[375px]:h-[21px] w-auto object-contain mix-blend-multiply shrink-0"
              />
            </Link>
          </div>

          {/* Right: Soft-Cream Rounded Pill Container (Search | Wishlist | Bag) */}
          <div className="flex items-center rounded-full bg-[#F3ECE3] px-1.5 py-1 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              className="w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 flex items-center justify-center text-[#292622] active:scale-95 transition-transform"
            >
              <Search className="w-[17px] h-[17px] stroke-[1.7]" />
            </button>

            <span className="h-4 w-px bg-[#D7C9B8]/90" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="relative w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 flex items-center justify-center text-[#651728] active:scale-95 transition-transform"
            >
              <Heart className="w-[17px] h-[17px] stroke-[1.7]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[15px] h-[15px] px-1 bg-[#651728] text-white text-[9px] font-semibold flex items-center justify-center rounded-full">
                  {wishlist.length}
                </span>
              )}
            </button>

            <span className="h-4 w-px bg-[#D7C9B8]/90" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              aria-label={`Shopping bag (${bagCount} items)`}
              className="relative w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 flex items-center justify-center text-[#292622] active:scale-95 transition-transform"
            >
              <ShoppingBag className="w-[17px] h-[17px] stroke-[1.7]" />
              {bagCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 bg-[#651728] text-white text-[10px] font-semibold flex items-center justify-center rounded-full">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* =================================================================
            DESKTOP & TABLET HEADER (>= 768px): Unchanged
           ================================================================= */}
        <div className="hidden md:flex max-w-[1440px] mx-auto px-6 lg:px-10 items-center justify-between gap-4">
          {/* Tablet Menu & Search Left */}
          <div className="flex items-center gap-0.5 lg:hidden shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="w-10 h-11 -ml-1.5 flex items-center justify-center text-[#282521] hover:text-[#AD9065] active:scale-95 transition-all"
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
            </button>
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              className="w-10 h-11 flex items-center justify-center text-[#282521] hover:text-[#AD9065] active:scale-95 transition-all"
            >
              <Search className="w-4 h-4 stroke-[1.5]" />
            </button>
          </div>

          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
            <img
              src="/images/logo-emblem.png"
              alt=""
              className="h-10 sm:h-12 lg:h-13 w-auto object-contain mix-blend-multiply"
            />
            <img
              src="/images/logo-text.png"
              alt={`${siteConfig.brandName} ${siteConfig.brandSubtitle}`}
              className="h-[22px] sm:h-7 lg:h-9 w-auto object-contain mix-blend-multiply"
            />
          </Link>

          {/* Desktop Primary Navigation: HOME | FABRICS | LACES | ACCESSORIES */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-10"
          >
            <div onMouseEnter={() => setActiveMegaMenu(null)} className="relative py-1">
              <Link
                to="/"
                className={`text-xs tracking-[0.2em] uppercase font-medium transition-colors pb-1 border-b ${
                  location.pathname === '/'
                    ? 'text-[#651728] border-[#651728]'
                    : 'text-[#292622] border-transparent hover:text-[#651728]'
                }`}
              >
                HOME
              </Link>
            </div>
            {navCategories.map((slug) => {
              const cat = getCategoryBySlug(slug);
              if (!cat) return null;
              const isOpen = activeMegaMenu === slug;
              return (
                <div
                  key={slug}
                  onMouseEnter={() => setActiveMegaMenu(slug)}
                  className="relative py-1"
                >
                  <Link
                    to={`/collections/${cat.slug}`}
                    className={`text-xs tracking-[0.2em] uppercase font-medium transition-colors pb-1 border-b ${
                      isOpen || location.pathname.startsWith(`/collections/${cat.slug}`)
                        ? 'text-[#651728] border-[#651728]'
                        : 'text-[#292622] border-transparent hover:text-[#651728]'
                    }`}
                  >
                    {cat.navLabel}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Right Utility Icons */}
          <div className="flex items-center gap-1 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              className="hidden lg:inline-flex p-2 text-[#282521] hover:text-[#AD9065] transition-colors"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.5]" />
            </button>

            {!user ? (
              <Link
                to="/login"
                aria-label="Login"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 min-h-[36px] border border-[#651728]/30 text-[#651728] hover:border-[#651728] hover:bg-[#651728] hover:text-[#FCFAF7] text-[10px] sm:text-[11px] uppercase tracking-[0.14em] font-medium transition-colors shrink-0"
              >
                <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.5]" />
                <span>Login</span>
              </Link>
            ) : (
              <div ref={accountMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((o) => !o)}
                  aria-expanded={accountMenuOpen}
                  aria-label="Account menu"
                  className="inline-flex items-center gap-1.5 px-2 sm:px-3 py-1.5 min-h-[36px] border border-[#282521]/20 bg-[#E4D7C5]/35 text-[#282521] hover:border-[#AD9065] text-[11px] uppercase tracking-[0.12em] font-medium transition-colors"
                >
                  <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.5] text-[#AD9065]" />
                  <span className="hidden sm:inline max-w-[110px] truncate">{firstName}</span>
                  <ChevronDown className="w-3 h-3 opacity-70" />
                </button>

                {accountMenuOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-[#F8F5EF] border border-[#282521]/15 shadow-lg py-1.5 z-50 text-xs">
                    <div className="px-4 py-2 border-b border-[#282521]/10">
                      <p className="font-medium text-[#282521] truncate">{user.name}</p>
                      <p className="text-[10px] text-[#282521]/60 truncate">{user.email}</p>
                    </div>
                    {isAdmin ? (
                      <>
                        <a
                          href={ADMIN_URL}
                          className="flex items-center gap-2 px-4 py-2.5 text-[#282521] hover:bg-[#E4D7C5]/40 transition-colors"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-[#AD9065]" />
                          <span>Admin Dashboard</span>
                        </a>
                        <button
                          type="button"
                          onClick={async () => {
                            setAccountMenuOpen(false);
                            await logoutCustomer();
                            navigate('/');
                          }}
                          className="w-full flex items-center gap-2 px-4 py-2.5 text-left text-red-800 hover:bg-red-50 transition-colors"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Logout</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          to="/account"
                          onClick={() => setAccountMenuOpen(false)}
                          className="block px-4 py-2.5 text-[#282521] hover:bg-[#E4D7C5]/40 transition-colors"
                        >
                          My Account
                        </Link>
                        <Link
                          to="/account?tab=orders"
                          onClick={() => setAccountMenuOpen(false)}
                          className="block px-4 py-2.5 text-[#282521] hover:bg-[#E4D7C5]/40 transition-colors"
                        >
                          My Orders
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            setAccountMenuOpen(false);
                            setIsWishlistOpen(true);
                          }}
                          className="w-full text-left px-4 py-2.5 text-[#282521] hover:bg-[#E4D7C5]/40 transition-colors"
                        >
                          Wishlist ({wishlist.length})
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            setAccountMenuOpen(false);
                            await logoutCustomer();
                            navigate('/');
                          }}
                          className="w-full flex items-center gap-2 px-4 py-2.5 text-left text-red-800 hover:bg-red-50 border-t border-[#282521]/10 transition-colors"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Logout</span>
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="relative w-10 h-11 md:w-auto md:h-auto md:p-2 flex items-center justify-center text-[#282521] hover:text-[#AD9065] active:scale-95 transition-all"
            >
              <Heart className="w-[18px] h-[18px] stroke-[1.5]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1 md:top-1 md:right-0.5 min-w-[15px] h-[15px] px-1 bg-[#AD9065] text-white text-[9px] font-medium flex items-center justify-center rounded-full">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              aria-label={`Shopping bag (${bagCount} items)`}
              className="relative w-10 h-11 md:w-auto md:h-auto md:p-2 -mr-1 text-[#282521] hover:text-[#AD9065] active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <ShoppingBag className="w-[18px] h-[18px] stroke-[1.5]" />
              {bagCount > 0 && (
                <span className="absolute top-1.5 right-1 md:static min-w-[15px] h-[15px] md:min-w-[17px] md:h-[17px] px-1 bg-[#282521] text-[#F8F5EF] text-[9px] md:text-[10px] font-medium flex items-center justify-center rounded-full">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      <AnimatePresence>
        {activeCategoryObj && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block absolute left-0 right-0 bg-[#F8F5EF] border-b border-[#282521]/12 shadow-sm"
          >
            <div className="max-w-[1440px] mx-auto px-10 py-10 grid grid-cols-12 gap-8">
              {/* Subcategories List */}
              <div className={activeCategoryObj.includeLiningInMenu ? 'col-span-4' : 'col-span-6'}>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#AD9065] mb-4 font-medium">
                  {activeCategoryObj.name} Categories
                </p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                  {activeCategoryObj.subcategories.map((sub) => (
                    <Link
                      key={sub.id}
                      to={`/collections/${activeCategoryObj.slug}?subcategory=${sub.id}`}
                      className="text-sm text-[#282521]/85 hover:text-[#AD9065] transition-colors py-0.5"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
                <Link
                  to={`/collections/${activeCategoryObj.slug}`}
                  className="inline-flex items-center gap-2 mt-6 text-xs uppercase tracking-[0.16em] text-[#282521] hover:text-[#AD9065] border-b border-[#282521]/30 pb-1 transition-colors"
                >
                  View All {activeCategoryObj.name}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Lining Sub-column under Fabrics */}
              {activeCategoryObj.includeLiningInMenu && liningCategory && (
                <div className="col-span-3 border-l border-[#282521]/10 pl-8">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#AD9065] mb-4 font-medium">
                    Lining Foundations
                  </p>
                  <div className="flex flex-col gap-2.5">
                    {liningCategory.subcategories.map((sub) => (
                      <Link
                        key={sub.id}
                        to={`/collections/lining?subcategory=${sub.id}`}
                        className="text-sm text-[#282521]/85 hover:text-[#AD9065] transition-colors py-0.5"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                  <Link
                    to="/collections/lining"
                    className="inline-flex items-center gap-2 mt-6 text-xs uppercase tracking-[0.16em] text-[#282521] hover:text-[#AD9065] border-b border-[#282521]/30 pb-1 transition-colors"
                  >
                    Explore All Linings
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}

              {/* Featured Category Imagery */}
              <div
                className={`${
                  activeCategoryObj.includeLiningInMenu ? 'col-span-5' : 'col-span-6'
                } grid grid-cols-2 gap-5`}
              >
                <Link
                  to={`/collections/${activeCategoryObj.slug}`}
                  className="group relative overflow-hidden bg-[#E4D7C5] aspect-[4/3]"
                >
                  <img
                    src={activeCategoryObj.image}
                    alt={activeCategoryObj.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#282521]/55 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-[#F8F5EF]">
                    <p className="text-[10px] uppercase tracking-[0.18em] opacity-85">Featured Edit</p>
                    <p className="font-serif text-xl">{activeCategoryObj.featuredHeading}</p>
                  </div>
                </Link>

                {activeCategoryObj.includeLiningInMenu && liningCategory ? (
                  <Link
                    to="/collections/lining"
                    className="group relative overflow-hidden bg-[#E4D7C5] aspect-[4/3]"
                  >
                    <img
                      src={liningCategory.image}
                      alt="Essential Linings"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#282521]/55 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-[#F8F5EF]">
                      <p className="text-[10px] uppercase tracking-[0.18em] opacity-85">Collection</p>
                      <p className="font-serif text-xl">Essential Linings</p>
                    </div>
                  </Link>
                ) : (
                  <Link
                    to={`/collections/${activeCategoryObj.slug}`}
                    className="group flex flex-col justify-between p-6 bg-[#E4D7C5]/45 border border-[#282521]/10 hover:border-[#AD9065] transition-colors"
                  >
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#AD9065] mb-2">
                        Curated Selection
                      </p>
                      <h4 className="font-serif text-2xl text-[#282521] mb-2">
                        {activeCategoryObj.name}
                      </h4>
                      <p className="text-xs leading-relaxed text-[#282521]/75">
                        {activeCategoryObj.shortDesc}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#282521] group-hover:text-[#AD9065] transition-colors">
                      Shop Collection <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>

      {/* =================================================================
          MOBILE NAVIGATION DRAWER (Outside <header> for clean fixed viewport)
         ================================================================= */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#292622]/50 backdrop-blur-[2px] z-50 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 left-0 bottom-0 h-[100dvh] w-[88vw] max-w-[380px] bg-[#FCFAF7] z-50 lg:hidden flex flex-col overflow-hidden shadow-[12px_0_40px_rgba(41,38,34,0.18)]"
            >
              {/* Drawer Top Brand Bar */}
              <div className="flex items-center justify-between px-5 py-4 bg-[#F5F0E8] border-b border-[#E9DFD1] shrink-0">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <img
                    src="/images/logo-emblem-burgundy.png"
                    alt=""
                    className="h-10 w-auto object-contain"
                  />
                  <img
                    src="/images/logo-text.png"
                    alt={siteConfig.brandName}
                    className="h-5 w-auto object-contain mix-blend-multiply"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 rounded-full border border-[#C5B6A5]/60 bg-[#FCFAF7] flex items-center justify-center text-[#651728] active:scale-95 transition-transform"
                >
                  <X className="w-4 h-4 stroke-[1.8]" />
                </button>
              </div>

              {/* Quick Search Trigger */}
              <div className="px-5 pt-4 pb-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsSearchOpen(true);
                  }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-full bg-[#F5F0E8] border border-[#E9DFD1] text-left text-xs text-[#292622]/65 hover:border-[#B89A68] transition-colors"
                >
                  <Search className="w-4 h-4 text-[#651728] stroke-[1.7] shrink-0" />
                  <span>Search silk, lace, lining, pearls...</span>
                </button>
              </div>

              {/* Smooth Scrollable Navigation Body */}
              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto overscroll-contain px-5 py-3 space-y-1.5"
              >
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-2.5 px-3 rounded-[10px] text-xs tracking-[0.18em] uppercase font-semibold transition-colors ${
                    location.pathname === '/'
                      ? 'bg-[#651728] text-[#FCFAF7]'
                      : 'text-[#292622] hover:bg-[#F5F0E8]'
                  }`}
                >
                  <span>Home</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-75" />
                </Link>

                {/* Category Accordions with Swatch Thumbnails */}
                <div className="pt-2 space-y-2">
                  <p className="px-1 text-[10px] uppercase tracking-[0.22em] text-[#B89A68] font-semibold">
                    Collections
                  </p>
                  {primaryCategories.map((cat) => {
                    const isExpanded = expandedMobileCat === cat.slug;
                    return (
                      <div
                        key={cat.slug}
                        className="rounded-[12px] border border-[#E9DFD1] bg-[#FFFFFF] overflow-hidden"
                      >
                        <div className="flex items-center justify-between p-2.5">
                          <Link
                            to={`/collections/${cat.slug}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center gap-3 flex-1 min-w-0"
                          >
                            <img
                              src={cat.image}
                              alt=""
                              className="w-9 h-9 rounded-[8px] object-cover bg-[#F5F0E8] shrink-0"
                            />
                            <div className="min-w-0">
                              <span className="block font-serif text-[18px] leading-tight text-[#292622]">
                                {cat.name}
                              </span>
                              <span className="block text-[10px] text-[#292622]/55 truncate">
                                {cat.subcategories.length} styles
                              </span>
                            </div>
                          </Link>
                          <button
                            type="button"
                            onClick={() => setExpandedMobileCat(isExpanded ? null : cat.slug)}
                            aria-label={`Toggle ${cat.name} subcategories`}
                            className="w-9 h-9 rounded-full flex items-center justify-center text-[#651728] hover:bg-[#F5F0E8] transition-colors shrink-0"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22 }}
                              className="overflow-hidden border-t border-[#F5F0E8]"
                            >
                              <div className="p-2.5 bg-[#FCFAF7] flex flex-wrap gap-1.5">
                                {cat.subcategories.map((sub) => (
                                  <Link
                                    key={sub.id}
                                    to={`/collections/${cat.slug}?subcategory=${sub.id}`}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="px-3 py-1.5 rounded-full border border-[#E9DFD1] bg-[#FFFFFF] text-[11.5px] text-[#292622]/85 hover:border-[#651728] hover:text-[#651728] transition-colors"
                                  >
                                    {sub.name}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

                {/* Editorial Quick Links */}
                <div className="pt-3 border-t border-[#E9DFD1] space-y-1">
                  <Link
                    to="/collections/fabrics?subcategory=dyeable-fabrics"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2 px-2 text-xs tracking-[0.16em] uppercase text-[#651728] font-medium"
                  >
                    <span>The Dyeable Edit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/about"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 px-2 text-xs tracking-[0.16em] uppercase text-[#292622]/80"
                  >
                    About Us
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 px-2 text-xs tracking-[0.16em] uppercase text-[#292622]/80"
                  >
                    Contact &amp; Enquiries
                  </Link>
                </div>
              </div>

              {/* Drawer Bottom Account Footer */}
              <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-[#E9DFD1] bg-[#F5F0E8] flex items-center justify-between gap-2.5 shrink-0">
                {user ? (
                  <>
                    {isAdmin ? (
                      <a
                        href={ADMIN_URL}
                        className="flex-1 py-2.5 px-4 rounded-full bg-[#651728] text-[#FCFAF7] flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em] font-medium"
                      >
                        <ShieldCheck className="w-4 h-4 stroke-[1.6]" /> Admin
                      </a>
                    ) : (
                      <Link
                        to="/account"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex-1 py-2.5 px-4 rounded-full bg-[#651728] text-[#FCFAF7] flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em] font-medium"
                      >
                        <User className="w-4 h-4 stroke-[1.6]" /> {firstName || 'Account'}
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={async () => {
                        setMobileMenuOpen(false);
                        await logoutCustomer();
                        navigate('/');
                      }}
                      className="py-2.5 px-4 rounded-full border border-[#651728]/35 text-[#651728] flex items-center justify-center gap-1.5 text-xs uppercase tracking-[0.14em] font-medium"
                    >
                      <LogOut className="w-3.5 h-3.5 stroke-[1.6]" /> Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex-1 py-2.5 px-4 rounded-full bg-[#651728] text-[#FCFAF7] flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em] font-medium"
                    >
                      <User className="w-4 h-4 stroke-[1.6]" /> Login
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setIsWishlistOpen(true);
                      }}
                      className="py-2.5 px-4 rounded-full border border-[#651728]/35 bg-[#FCFAF7] text-[#651728] flex items-center justify-center gap-1.5 text-xs uppercase tracking-[0.14em] font-medium"
                    >
                      <Heart className="w-3.5 h-3.5 stroke-[1.6]" /> ({wishlist.length})
                    </button>
                  </>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
