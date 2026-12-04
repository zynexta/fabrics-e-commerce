import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const FABRIC_CATEGORIES = [
  {
    id: 'silk',
    name: 'Silk',
    image: '/images/new-arrival-silk-charmeuse.jpg',
    to: '/collections/fabrics?subcategory=silk-fabrics',
  },
  {
    id: 'organza',
    name: 'Organza',
    image: '/images/cat-explore-organza.jpg',
    to: '/collections/fabrics?subcategory=organza-fabrics',
  },
  {
    id: 'lace',
    name: 'Lace',
    image: '/images/new-arrival-chantilly-lace.jpg',
    to: '/collections/laces',
  },
  {
    id: 'cotton',
    name: 'Cotton',
    image: '/images/cat-explore-cotton.jpg',
    to: '/collections/fabrics?subcategory=cotton-fabrics',
  },
];

export default function ExploreByCategorySection() {
  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-[#F5F0E8] border-y border-[#E9DFD1]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Editorial Heading */}
          <div className="lg:col-span-3">
            <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-[#651728] font-semibold mb-3">
              Explore By Material
            </p>
            <h2 className="font-serif text-[32px] sm:text-[36px] lg:text-[40px] leading-[1.12] text-[#292622] font-normal">
              Find the Perfect Fabric for Your Design
            </h2>
            <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
              <span className="w-8 h-[2px] bg-[#651728]" />
              <span className="w-5 h-[2px] bg-[#B89A68]" />
            </div>
          </div>

          {/* Right 4 Square Fabric Cards */}
          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
            {FABRIC_CATEGORIES.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  to={item.to}
                  className="group relative block aspect-square w-full overflow-hidden rounded-[12px] bg-[#E9DFD1]/60 border border-[#C5B6A5]/30 shadow-[0_6px_20px_rgba(41,38,34,0.06)] hover:shadow-[0_12px_28px_rgba(101,23,40,0.12)] hover:border-[#B89A68] transition-all duration-300"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#292622]/70 via-[#292622]/15 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
                  <span className="absolute bottom-3.5 sm:bottom-4 inset-x-0 text-center font-serif text-[19px] sm:text-[21px] lg:text-[23px] font-normal text-[#FCFAF7] tracking-wide drop-shadow-xs">
                    {item.name}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
