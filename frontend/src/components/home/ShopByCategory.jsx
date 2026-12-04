import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { primaryCategories } from '../../data/categories';
import { useStore } from '../../context/StoreContext';

export default function ShopByCategory() {
  const { liveCategories } = useStore();

  const displayCategories = useMemo(() => {
    if (!liveCategories?.length) return primaryCategories;
    const staticBySlug = new Map(primaryCategories.map((c) => [c.slug, c]));
    return liveCategories.map((cat) => {
      const s = cat.slug?.toLowerCase();
      const staticMatch =
        staticBySlug.get(s) ||
        staticBySlug.get(`${s}s`) ||
        (s?.endsWith('s') ? staticBySlug.get(s.slice(0, -1)) : null);
      return {
        id: cat._id || cat.slug,
        slug: cat.slug,
        name: cat.name,
        image: cat.image?.url || staticMatch?.image || '/images/cat-fabrics.jpg',
      };
    });
  }, [liveCategories]);
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#FCFAF7]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#651728] font-semibold mb-2">
              Curated Departments
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#292622] font-normal">
              Shop by Category
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#292622]/70 max-w-sm">
            Explore foundational textiles, intricate borders, interior linings, and studio finishes.
          </p>
        </div>

        {/* Desktop: 4 equal-width tiles | Tablet: 2-column grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-7">
          {displayCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link to={`/collections/${cat.slug}`} className="group block">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[8px] bg-[#E9DFD1]/50 mb-3.5">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#292622]/0 group-hover:bg-[#651728]/10 transition-colors duration-300" />
                </div>
                <div className="flex items-center justify-between border-b border-[#C5B6A5]/60 pb-2.5 group-hover:border-[#651728] transition-colors">
                  <h3 className="font-serif text-xl sm:text-2xl text-[#292622] group-hover:text-[#651728] transition-colors">
                    {cat.name}
                  </h3>
                  <ArrowRight className="w-4 h-4 stroke-[1.5] text-[#B89A68] group-hover:text-[#651728] group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
