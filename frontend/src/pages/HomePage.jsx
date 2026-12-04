import HeroSection from '../components/home/HeroSection';
import ExploreByCategorySection from '../components/home/ExploreByCategorySection';
import ShopByCategory from '../components/home/ShopByCategory';
import NewArrivalsSection from '../components/home/NewArrivalsSection';
import FeaturedCollections from '../components/home/FeaturedCollections';
import DyeableSection from '../components/home/DyeableSection';
import AccessoriesShowcase from '../components/home/AccessoriesShowcase';
import BrandStorySection from '../components/home/BrandStorySection';
import { usePageMeta } from '../hooks/usePageMeta';

export default function HomePage() {
  usePageMeta(
    '',
    'Discover premium fabrics, intricate laces, essential linings, and curated tailoring accessories at U & A Creations by Angel Rose.'
  );

  return (
    <main>
      <HeroSection />
      <ExploreByCategorySection />
      <ShopByCategory />
      <NewArrivalsSection />
      <FeaturedCollections />
      <DyeableSection />
      <AccessoriesShowcase />
      <BrandStorySection />
    </main>
  );
}
