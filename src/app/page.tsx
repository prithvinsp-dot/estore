import { Hero, FeaturedCategories, BestSellers } from '@/components/home/HomeSections';
import { ValueProps, Newsletter } from '@/components/home/ValueProps';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <BestSellers />
      <ValueProps />
      <Newsletter />
    </>
  );
}
