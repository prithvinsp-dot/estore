'use client';

import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  Keyboard,
  Mouse,
  Headphones,
  Lamp,
  MonitorSmartphone,
  type LucideIcon,
} from 'lucide-react';
import { categories, products } from '@/data/products';

const iconMap: Record<string, LucideIcon> = {
  Keyboard,
  Mouse,
  Headphones,
  Lamp,
  MonitorSmartphone,
};

const categoryImages: Record<string, string> = {
  keyboards:
    'https://images.pexels.com/photos/5152261/pexels-photo-5152261.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&fit=crop',
  mice: 'https://images.pexels.com/photos/7151696/pexels-photo-7151696.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&fit=crop',
  audio: 'https://images.pexels.com/photos/7772548/pexels-photo-7772548.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&fit=crop',
  lighting:
    'https://images.pexels.com/photos/7439756/pexels-photo-7439756.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&fit=crop',
  'desk-essentials':
    'https://images.pexels.com/photos/34502055/pexels-photo-34502055.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&fit=crop',
};

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          Shop by Category
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground sm:text-base">
          Five focused categories. Every product picked to earn its place on
          your desk.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat, i) => {
          const Icon = iconMap[cat.icon] ?? ChevronRight;
          const count = products.filter((p) => p.category === cat.slug).length;
          const minPrice = Math.min(
            ...products.filter((p) => p.category === cat.slug).map((p) => p.price)
          );
          return (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className="group relative overflow-hidden rounded-3xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="aspect-[3/2] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={categoryImages[cat.slug]}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="font-display text-lg font-bold">{cat.name}</h2>
                      <p className="text-xs text-muted-foreground">{cat.description}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                </div>
                <p className="mt-4 text-xs text-muted-foreground">
                  {count} products · from {Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                  }).format(minPrice)}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
