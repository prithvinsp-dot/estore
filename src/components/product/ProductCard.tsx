'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Star, Plus } from 'lucide-react';
import type { Product } from '@/data/products';
import { formatPrice } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const badgeStyles: Record<string, string> = {
  'Best Seller': 'bg-amber-500/90 text-amber-950',
  New: 'bg-primary/90 text-primary-foreground',
  Limited: 'bg-red-500/90 text-white',
};

export function ProductCard({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    if (product.stock === 0 || added) return;
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5"
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <Badge
            className={`absolute left-3 top-3 border-0 ${badgeStyles[product.badge] ?? 'bg-primary'}`}
          >
            {product.badge}
          </Badge>
        )}
        {product.stock === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/70 backdrop-blur-[2px]">
            <Badge variant="secondary" className="font-medium">
              Out of Stock
            </Badge>
          </div>
        )}
        <Button
          size="sm"
          className="absolute bottom-3 right-3 h-9 gap-1.5 opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100 max-sm:opacity-100"
          onClick={handleAdd}
          disabled={product.stock === 0}
        >
          {added ? 'Added' : <><Plus className="h-4 w-4" /> Add</>}
        </Button>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span className="font-medium text-foreground">{product.rating}</span>
          <span>({product.reviewCount})</span>
        </div>
        <h3 className="font-display text-sm font-semibold leading-snug">
          {product.name}
        </h3>
        <p className="line-clamp-1 text-xs text-muted-foreground">{product.tagline}</p>
        <div className="mt-auto flex items-baseline gap-2 pt-2">
          <span className="font-display text-base font-bold">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
