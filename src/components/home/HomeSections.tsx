'use client';

import Link from 'next/link';
import { ArrowRight, ChevronRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ProductCard } from '@/components/product/ProductCard';
import { getBestSellers, getFeaturedProducts, formatPrice } from '@/data/products';

const heroImage =
  'https://images.pexels.com/photos/5366225/pexels-photo-5366225.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1000&fit=crop';

const categories = [
  {
    slug: 'keyboards',
    name: 'Keyboards',
    description: 'Gasket-mounted, hot-swappable boards',
    icon: Zap,
    image:
      'https://images.pexels.com/photos/5152261/pexels-photo-5152261.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
  },
  {
    slug: 'mice',
    name: 'Mice',
    description: 'Featherweight precision sensors',
    icon: ChevronRight,
    image:
      'https://images.pexels.com/photos/7151696/pexels-photo-7151696.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
  },
  {
    slug: 'audio',
    name: 'Audio',
    description: 'ANC headphones and desktop monitors',
    icon: ChevronRight,
    image:
      'https://images.pexels.com/photos/7772548/pexels-photo-7772548.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
  },
  {
    slug: 'lighting',
    name: 'Lighting',
    description: 'Glare-free light bars and task lamps',
    icon: ChevronRight,
    image:
      'https://images.pexels.com/photos/7439756/pexels-photo-7439756.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
  },
  {
    slug: 'desk-essentials',
    name: 'Desk Essentials',
    description: 'Stands, docks and organizers',
    icon: ChevronRight,
    image:
      'https://images.pexels.com/photos/34502055/pexels-photo-34502055.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
  },
];

export function Hero() {
  const featured = getFeaturedProducts();
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroImage}
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        <div className="max-w-2xl animate-fade-up">
          <Badge
            variant="outline"
            className="mb-6 gap-1.5 border-primary/40 bg-primary/10 text-primary"
          >
            <Zap className="h-3 w-3" /> New season, new setup
          </Badge>
          <h1 className="font-display text-4xl font-bold leading-[1.1] text-balance sm:text-6xl lg:text-7xl">
            Gear for desks that{' '}
            <span className="text-primary">mean business.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Keyboards, audio, lighting and essentials — curated for people who
            care about the tools they touch every day. Minimal design,
            uncompromising performance.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" className="h-12 px-7 font-semibold" asChild>
              <Link href="/products">
                Shop Now <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-7" asChild>
              <Link href="/categories">Explore Categories</Link>
            </Button>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            Free shipping over $150 · 30-day returns · 2-year warranty
          </p>
        </div>
      </div>
    </section>
  );
}

export function FeaturedCategories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Featured Categories
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Start with what your setup is missing
          </p>
        </div>
        <Link
          href="/categories"
          className="hidden items-center gap-1 text-sm font-medium text-primary hover:underline sm:flex"
        >
          View all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map((cat, i) => (
          <Link
            key={cat.slug}
            href={`/products?category=${cat.slug}`}
            className="group relative overflow-hidden rounded-2xl border bg-card"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="aspect-[4/3] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-3">
              <h3 className="font-display text-sm font-semibold">{cat.name}</h3>
              <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                {cat.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function BestSellers() {
  const bestSellers = getBestSellers();
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Best Sellers
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            What the community is running right now
          </p>
        </div>
        <Link
          href="/products"
          className="hidden items-center gap-1 text-sm font-medium text-primary hover:underline sm:flex"
        >
          Shop all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {bestSellers.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
