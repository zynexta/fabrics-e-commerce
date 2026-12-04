import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { featuredCollections } from '../../data/categories';

export default function FeaturedCollections() {
  const [, delicateLaces, essentialLinings, finishingTouches] = featuredCollections;

  return (
    <section className="relative overflow-hidden py-14 sm:py-18 lg:py-22 bg-[#FCFAF7]">
      {/* Subtle warm ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[320px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(233,223,209,0.65) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10">
        {/* Centered Editorial Heading */}
        <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-11">
          <div className="inline-flex items-center justify-center gap-3.5 sm:gap-5 mb-2">
            <span className="w-8 sm:w-11 h-px bg-[#B89A68]/75" />
            <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.26em] text-[#B89A68] font-medium">
              Editorial Focus
            </p>
            <span className="w-8 sm:w-11 h-px bg-[#B89A68]/75" />
          </div>

          <h2 className="font-serif text-[36px] sm:text-[48px] lg:text-[56px] text-[#292622] font-normal leading-[1.08] tracking-[-0.01em]">
            Signature <em className="italic text-[#651728] font-normal">Collections</em>
          </h2>

          <p className="mt-2 text-[13.5px] sm:text-[15px] text-[#292622]/70 font-normal">
            Curated fabric stories for timeless creations
          </p>
        </div>

        {/* Asymmetric Bento Grid: 51% Left / 49% Right */}
        <div className="grid grid-cols-1 md:grid-cols-[51fr_49fr] gap-3 sm:gap-4 md:h-[460px] lg:h-[540px]">
          {/* 1. Left Featured Fabric Card (Full height of Bento Grid) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="h-full min-h-0"
          >
            <Link
              to="/collections/fabrics"
              className="group relative block w-full h-full min-h-[340px] sm:min-h-[380px] md:min-h-0 overflow-hidden rounded-[18px] bg-[#E9DFD1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A68]"
            >
              <img
                src="/images/hero-silk.jpg"
                alt="Flowing champagne and ivory mulberry silk fabric"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              {/* Subtle neutral dark bottom-left scrim only behind text area */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-[#292622]/72 via-[#292622]/22 to-transparent"
              />

              <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 lg:bottom-10 lg:left-10 z-10 text-[#FCFAF7] max-w-md">
                <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-[#B89A68] font-medium mb-2">
                  The Fabric Edit
                </p>
                <h3 className="font-serif text-[30px] sm:text-[36px] lg:text-[42px] leading-[1.1] font-normal mb-5">
                  Elevated <br className="hidden sm:inline" />
                  Fabric Stories
                </h3>
                <span className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#B89A68]/85 text-[#FCFAF7] text-xs tracking-[0.14em] uppercase font-medium group-hover:bg-[#651728] group-hover:border-[#651728] group-hover:text-[#FCFAF7] transition-colors duration-300">
                  <span>Explore Edit</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.7] transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Right Column: Top Wide Laces Card + Bottom Two Equal Cards */}
          <div className="grid grid-cols-1 grid-rows-[auto_auto] md:grid-rows-2 gap-3 sm:gap-4 h-full min-h-0">
            {/* 2. Top Right: Laces Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="h-full min-h-0"
            >
              <Link
                to={delicateLaces.link}
                className="group relative block w-full h-full min-h-[200px] sm:min-h-[220px] md:min-h-0 overflow-hidden rounded-[18px] bg-[#F5F0E8] border border-[#E9DFD1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A68]"
              >
                <img
                  src="/images/hero-lace.jpg"
                  alt={delicateLaces.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-left transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                {/* Soft cream negative-space gradient on the right */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F5F0E8]/78 to-[#F5F0E8]"
                />

                <div className="relative z-10 h-full flex flex-col justify-center items-end text-right px-6 sm:px-8 lg:px-10 py-6">
                  <div className="max-w-[58%] sm:max-w-[50%]">
                    <p className="text-[10px] sm:text-[10.5px] uppercase tracking-[0.2em] text-[#8A6F47] font-semibold mb-1.5">
                      Delicate Detailing
                    </p>
                    <h3 className="font-serif text-[28px] sm:text-[32px] lg:text-[36px] leading-[1.1] text-[#651728] font-normal mb-3">
                      Laces
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#292622] border-b border-[#292622]/45 pb-0.5 group-hover:text-[#651728] group-hover:border-[#651728] transition-colors duration-300">
                      <span>Discover Laces</span>
                      <ArrowRight className="w-3.5 h-3.5 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Bottom Right Row: Two Equal Cards (Linings & Accessories) */}
            <div className="grid grid-cols-1 min-[350px]:grid-cols-2 gap-3 sm:gap-4 h-full min-h-0">
              {/* 3. Linings Card */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="h-full min-h-0"
              >
                <Link
                  to={essentialLinings.link}
                  className="group relative block w-full h-full min-h-[190px] sm:min-h-[210px] md:min-h-0 overflow-hidden rounded-[18px] bg-[#F5F0E8] border border-[#E9DFD1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A68]"
                >
                  <img
                    src="/images/cat-lining.jpg"
                    alt={essentialLinings.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#F5F0E8]/95 via-[#F5F0E8]/55 to-transparent"
                  />

                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 z-10 text-left">
                    <p className="text-[9.5px] sm:text-[10px] uppercase tracking-[0.18em] text-[#8A6F47] font-semibold mb-1">
                      Essential Linings
                    </p>
                    <h3 className="font-serif text-[22px] sm:text-[26px] lg:text-[28px] leading-[1.1] text-[#292622] font-normal mb-2">
                      Linings
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-[#292622] border-b border-[#292622]/45 pb-0.5 group-hover:text-[#651728] group-hover:border-[#651728] transition-colors duration-300">
                      <span>Explore Linings</span>
                      <ArrowRight className="w-3 h-3 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.div>

              {/* 4. Accessories Card */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="h-full min-h-0"
              >
                <Link
                  to={finishingTouches.link}
                  className="group relative block w-full h-full min-h-[190px] sm:min-h-[210px] md:min-h-0 overflow-hidden rounded-[18px] bg-[#F5F0E8] border border-[#E9DFD1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A68]"
                >
                  <img
                    src="/images/acc-measuring-tape.jpg"
                    alt={finishingTouches.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#F5F0E8]/95 via-[#F5F0E8]/55 to-transparent"
                  />

                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 z-10 text-left">
                    <p className="text-[9.5px] sm:text-[10px] uppercase tracking-[0.18em] text-[#8A6F47] font-semibold mb-1">
                      Finishing Touches
                    </p>
                    <h3 className="font-serif text-[22px] sm:text-[26px] lg:text-[28px] leading-[1.1] text-[#292622] font-normal mb-2">
                      Accessories
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-[#292622] border-b border-[#292622]/45 pb-0.5 group-hover:text-[#651728] group-hover:border-[#651728] transition-colors duration-300">
                      <span>View Accessories</span>
                      <ArrowRight className="w-3 h-3 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
