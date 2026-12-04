import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  MapPin,
  Mail,
  Phone,
  Clock,
  ArrowUpRight,
  Scissors,
  Sparkles,
  Truck,
  ShieldCheck,
  Layers,
  MessageCircle,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { primaryCategories } from '../data/categories';

function FooterColumn({ title, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[#282521]/10 md:border-none">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-4 min-h-[44px] md:py-0 md:min-h-0 md:mb-5 text-left active:opacity-75 transition-opacity"
      >
        <div className="space-y-1.5">
          <span className="block text-[11px] uppercase tracking-[0.22em] font-semibold text-[#651728]">
            {title}
          </span>
          <span className="hidden md:block w-6 h-[1.5px] bg-[#B89A68]" />
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#651728] md:hidden transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div className={`${open ? 'block pb-5' : 'hidden'} md:block`}>{children}</div>
    </div>
  );
}

function MobileAccordionRow({ title, Icon, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[#E9DFD1]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between py-4 min-h-[48px] text-left active:opacity-75 transition-opacity"
      >
        <span className="inline-flex items-center gap-3.5">
          <Icon className="w-[18px] h-[18px] text-[#651728] stroke-[1.6] shrink-0" />
          <span className="text-[12px] uppercase tracking-[0.2em] font-semibold text-[#651728]">
            {title}
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#651728] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && <div className="pb-4 pl-8 pr-2">{children}</div>}
    </div>
  );
}

function InstagramIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function PinterestIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.02 2C6.49 2 2 6.49 2 12.02c0 4.24 2.64 7.86 6.37 9.31-.09-.79-.17-2 .04-2.86.18-.78 1.2-5.08 1.2-5.08s-.31-.61-.31-1.52c0-1.42.82-2.48 1.85-2.48.87 0 1.29.65 1.29 1.44 0 .88-.56 2.19-.85 3.4-.24 1.02.51 1.85 1.52 1.85 1.82 0 3.22-1.92 3.22-4.69 0-2.45-1.76-4.17-4.27-4.17-2.91 0-4.62 2.18-4.62 4.44 0 .88.34 1.82.76 2.33.08.1.09.19.07.29-.08.32-.25 1.02-.29 1.16-.04.19-.15.23-.34.14-1.27-.59-2.06-2.45-2.06-3.94 0-3.21 2.33-6.16 6.72-6.16 3.53 0 6.27 2.51 6.27 5.87 0 3.51-2.21 6.33-5.28 6.33-1.03 0-2-.54-2.33-1.17l-.63 2.41c-.23.88-.85 1.99-1.27 2.66.96.3 1.97.46 3.03.46 5.53 0 10.02-4.49 10.02-10.02C22.04 6.49 17.55 2 12.02 2z" />
    </svg>
  );
}

const ATELIER_PROMISES = [
  { icon: Scissors, label: 'Cut-to-Order Yardage' },
  { icon: Sparkles, label: 'Curated Natural Textiles' },
  { icon: Truck, label: 'Pan-India Express Dispatch' },
  { icon: ShieldCheck, label: 'Verified Quality & Finish' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#FAF9F6] border-t border-[#E9DFD1] text-[#292622]">
      {/* ===================================================================
          MOBILE FOOTER (< 768px): Editorial Off-White + Burgundy Wave
         =================================================================== */}
      <div className="md:hidden relative bg-[#FAF6F0]">
        <div className="px-5 pt-9 pb-7 space-y-6">
          {/* Logo Header (Existing Brand Assets) */}
          <div className="flex justify-center">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/images/logo-emblem.png"
                alt=""
                className="h-13 w-auto object-contain mix-blend-multiply"
              />
              <span className="h-9 w-px bg-[#651728]/30" aria-hidden="true" />
              <img
                src="/images/logo-text.png"
                alt={`${siteConfig.brandName} ${siteConfig.brandSubtitle}`}
                className="h-8 w-auto object-contain mix-blend-multiply"
              />
            </Link>
          </div>

          {/* Centered Description */}
          <p className="text-center text-[13.5px] leading-[1.6] text-[#292622]/85 max-w-[34ch] mx-auto">
            A digital textile showroom dedicated to fine fabrics, delicate laces, essential
            linings, and curated tailoring accessories for designers and studios.
          </p>

          {/* 3 Social Pill Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {siteConfig.social.map((s) => {
              const lower = s.label.toLowerCase();
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#651728]/55 bg-[#FCFAF7] text-[11.5px] font-medium text-[#292622] hover:bg-[#651728] hover:text-[#FCFAF7] transition-colors"
                >
                  {lower.includes('instagram') && <InstagramIcon className="w-3.5 h-3.5 text-[#651728]" />}
                  {lower.includes('pinterest') && <PinterestIcon className="w-3.5 h-3.5 text-[#651728]" />}
                  {lower.includes('whatsapp') && <MessageCircle className="w-3.5 h-3.5 text-[#651728]" />}
                  <span>{s.label}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-70" />
                </a>
              );
            })}
          </div>

          {/* Champagne Gold Ornament Divider */}
          <div className="flex items-center gap-3 pt-1" aria-hidden="true">
            <span className="flex-1 h-px bg-[#B89A68]/50" />
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-5 h-5 text-[#B89A68]">
              <path d="M12 4c2.2 2.5 3.2 5 3.2 7.5 0 2.2-1.4 4-3.2 4s-3.2-1.8-3.2-4C8.8 9 9.8 6.5 12 4z" />
              <path d="M12 15.5c-2.8 0-5.4-1.4-6.8-4 2.4-.5 4.7.2 6.8 2.2 2.1-2 4.4-2.7 6.8-2.2-1.4 2.6-4 4-6.8 4z" />
            </svg>
            <span className="flex-1 h-px bg-[#B89A68]/50" />
          </div>

          {/* 3 Collapsible Accordion Rows */}
          <div>
            <MobileAccordionRow title="Collections" Icon={Layers}>
              <ul className="space-y-2.5 text-[13px] text-[#292622]/85">
                {primaryCategories.map((cat) => (
                  <li key={cat.slug}>
                    <Link to={`/collections/${cat.slug}`} className="hover:text-[#651728]">
                      {cat.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/collections/fabrics?subcategory=dyeable-fabrics"
                    className="hover:text-[#651728]"
                  >
                    Dyeable Edit
                  </Link>
                </li>
              </ul>
            </MobileAccordionRow>

            <MobileAccordionRow title="Studio & Policies" Icon={Scissors}>
              <ul className="space-y-2.5 text-[13px] text-[#292622]/85">
                <li>
                  <Link to="/about" className="hover:text-[#651728]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#651728]">
                    Customer Support
                  </Link>
                </li>
                <li>
                  <Link to="/shipping-policy" className="hover:text-[#651728]">
                    Shipping Policy
                  </Link>
                </li>
                <li>
                  <Link to="/return-policy" className="hover:text-[#651728]">
                    Returns &amp; Exchanges
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className="hover:text-[#651728]">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </MobileAccordionRow>

            <MobileAccordionRow title="Showroom Contact" Icon={MapPin}>
              <div className="space-y-2.5 text-[13px] text-[#292622]/85">
                <p>{siteConfig.contact.address}</p>
                <p>
                  <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-[#651728]">
                    {siteConfig.contact.email}
                  </a>
                </p>
                <p>
                  <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-[#651728]">
                    {siteConfig.contact.phone}
                  </a>
                </p>
                <p className="text-xs text-[#292622]/65">{siteConfig.contact.hours}</p>
              </div>
            </MobileAccordionRow>
          </div>
        </div>

        {/* Bottom Cream Silk Wave + Deep Burgundy Copyright Strip */}
        <div className="relative pt-2">
          <svg
            viewBox="0 0 390 72"
            preserveAspectRatio="none"
            className="w-full h-14 block"
            aria-hidden="true"
          >
            <path
              d="M0,28 C95,62 210,4 390,34 L390,72 L0,72 Z"
              fill="#ECE1D3"
            />
            <path
              d="M0,44 C115,66 245,16 390,38 L390,72 L0,72 Z"
              fill="#651728"
            />
          </svg>
          <div className="bg-gradient-to-b from-[#651728] to-[#48101D] px-5 pt-1 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center">
            <p className="text-[12px] text-[#FCFAF7]/90 tracking-[0.04em]">
              © {new Date().getFullYear()} U &amp; A Creations. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>

      {/* ===================================================================
          DESKTOP & TABLET FOOTER (>= 768px): Unchanged
         =================================================================== */}
      <div className="hidden md:block">
        {/* Subtle Top Studio Promise Strip */}
        <div className="border-b border-[#E9DFD1] bg-[#FCFAF7]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-4 sm:py-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {ATELIER_PROMISES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-start lg:justify-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#292622] font-medium"
                  >
                    <Icon className="w-4 h-4 text-[#B89A68] stroke-[1.6] shrink-0" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 pb-[max(3rem,env(safe-area-inset-bottom))] md:py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
            {/* Brand Column (Logo Section Preserved) */}
            <div className="md:col-span-4 lg:col-span-4 space-y-5">
              <Link to="/" className="inline-flex items-center gap-3">
                <img
                  src="/images/logo-emblem.png"
                  alt=""
                  className="h-14 sm:h-16 w-auto object-contain mix-blend-multiply"
                />
                <img
                  src="/images/logo-text.png"
                  alt={`${siteConfig.brandName} ${siteConfig.brandSubtitle}`}
                  className="h-8 sm:h-10 w-auto object-contain mix-blend-multiply"
                />
              </Link>
              <p className="text-sm leading-relaxed text-[#292622]/90 max-w-sm">
                A digital textile showroom dedicated to fine fabrics, delicate laces, essential
                linings, and curated tailoring accessories for designers and studios.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {siteConfig.social.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-[#C5B6A5]/70 bg-[#FFFFFF] text-[11px] uppercase tracking-[0.14em] text-[#292622] font-medium hover:border-[#651728] hover:bg-[#651728] hover:text-[#FCFAF7] transition-colors"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-70" />
                  </a>
                ))}
              </div>
            </div>

            {/* Shop Categories */}
            <div className="md:col-span-3 lg:col-span-2">
              <FooterColumn title="Collections">
                <ul className="space-y-3 text-sm text-[#292622]/90">
                  {primaryCategories.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        to={`/collections/${cat.slug}`}
                        className="inline-block hover:text-[#6D1A2B] hover:translate-x-0.5 transition-all"
                      >
                        {cat.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      to="/collections/fabrics?subcategory=dyeable-fabrics"
                      className="inline-block hover:text-[#6D1A2B] hover:translate-x-0.5 transition-all"
                    >
                      Dyeable Edit
                    </Link>
                  </li>
                </ul>
              </FooterColumn>
            </div>

            {/* About & Policies */}
            <div className="md:col-span-2 lg:col-span-3">
              <FooterColumn title="Studio & Policies">
                <ul className="space-y-3 text-sm text-[#282521]/80">
                  <li>
                    <Link
                      to="/about"
                      className="inline-block hover:text-[#6D1A2B] hover:translate-x-0.5 transition-all"
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="inline-block hover:text-[#6D1A2B] hover:translate-x-0.5 transition-all"
                    >
                      Customer Support
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/shipping-policy"
                      className="inline-block hover:text-[#6D1A2B] hover:translate-x-0.5 transition-all"
                    >
                      Shipping Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/return-policy"
                      className="inline-block hover:text-[#6D1A2B] hover:translate-x-0.5 transition-all"
                    >
                      Returns &amp; Exchanges
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/privacy-policy"
                      className="inline-block hover:text-[#6D1A2B] hover:translate-x-0.5 transition-all"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                </ul>
              </FooterColumn>
            </div>

            {/* Showroom Contact */}
            <div className="md:col-span-3 lg:col-span-3">
              <FooterColumn title="Showroom Contact">
                <div className="rounded-xl border border-[#E9DFD1] bg-[#FFFFFF] p-4 sm:p-5 space-y-3 text-sm text-[#292622] shadow-[0_4px_16px_rgba(41,38,34,0.03)]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#B89A68] shrink-0 mt-0.5 stroke-[1.6]" />
                    <p className="leading-relaxed text-[13px]">{siteConfig.contact.address}</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#B89A68] shrink-0 stroke-[1.6]" />
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-[13px] hover:text-[#651728] transition-colors break-all"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#B89A68] shrink-0 stroke-[1.6]" />
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className="text-[13px] hover:text-[#651728] transition-colors"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5 pt-2 border-t border-[#F5F0E8]">
                    <Clock className="w-3.5 h-3.5 text-[#B89A68] shrink-0 stroke-[1.6]" />
                    <p className="text-xs text-[#292622]/75">{siteConfig.contact.hours}</p>
                  </div>
                </div>
              </FooterColumn>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="mt-12 sm:mt-14 pt-7 border-t border-[#E9DFD1] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#292622]/80 tracking-[0.06em]">
            <p>
              © {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
            </p>
            <p className="font-serif italic text-sm text-[#282521]/75 tracking-normal">
              Crafted for bespoke tailoring &amp; creative studios.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
