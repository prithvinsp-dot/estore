'use client';

import { use, useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Star,
  Minus,
  Plus,
  ShoppingCart,
  Check,
  ChevronLeft,
  Truck,
  ShieldCheck,
  RotateCcw,
  PackageX,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ProductCard } from '@/components/product/ProductCard';
import { useCart } from '@/context/CartContext';
import {
  getProduct,
  getRelatedProducts,
  formatPrice,
  categories,
} from '@/data/products';
import { cn } from '@/lib/utils';

export default function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const product = getProduct(params.id);
  const { addItem, openCart } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const related = useMemo(
    () => (product ? getRelatedProducts(product) : []),
    [product]
  );

  if (!product) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-32 text-center">
        <PackageX className="h-12 w-12 text-muted-foreground" />
        <h1 className="font-display text-2xl font-bold">Product not found</h1>
        <p className="text-sm text-muted-foreground">
          The product you&apos;re looking for doesn&apos;t exist or was removed.
        </p>
        <Button asChild>
          <Link href="/products">
            <ChevronLeft className="mr-2 h-4 w-4" /> Back to Shop
          </Link>
        </Button>
      </div>
    );
  }

  const category = categories.find((c) => c.slug === product.category);
  const inStock = product.stock > 0;
  const lowStock = inStock && product.stock <= 10;

  const handleAdd = () => {
    if (!inStock) return;
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-foreground">Shop</Link>
        <span>/</span>
        <Link
          href={`/products?category=${product.category}`}
          className="hover:text-foreground"
        >
          {category?.name}
        </Link>
        <span>/</span>
        <span className="truncate text-foreground">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div className="animate-fade-in">
          <div className="relative aspect-square overflow-hidden rounded-2xl border bg-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={activeImage}
              src={product.gallery[activeImage]}
              alt={product.name}
              className="h-full w-full animate-fade-in object-cover"
            />
            {product.badge && (
              <Badge className="absolute left-4 top-4 border-0 bg-primary">
                {product.badge}
              </Badge>
            )}
          </div>
          <div className="mt-3 grid grid-cols-4 gap-3">
            {product.gallery.map((src, i) => (
              <button
                key={src}
                onClick={() => setActiveImage(i)}
                className={cn(
                  'aspect-square overflow-hidden rounded-xl border-2 transition-all',
                  activeImage === i
                    ? 'border-primary'
                    : 'border-transparent opacity-60 hover:opacity-100'
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    'h-4 w-4',
                    i < Math.round(product.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-muted-foreground/40'
                  )}
                />
              ))}
            </span>
            <span className="font-medium text-foreground">{product.rating}</span>
            <span>({product.reviewCount} reviews)</span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-base text-muted-foreground">{product.tagline}</p>

          <div className="mt-5 flex items-center gap-3">
            <span className="font-display text-3xl font-bold">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <>
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
                <Badge variant="destructive" className="font-medium">
                  Save {Math.round((1 - product.price / product.compareAtPrice) * 100)}%
                </Badge>
              </>
            )}
          </div>

          <div className="mt-3">
            {inStock ? (
              <Badge
                variant="outline"
                className={cn(
                  'gap-1.5 border-green-500/40 bg-green-500/10 text-green-600 dark:text-green-400'
                )}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                {lowStock ? `Only ${product.stock} left in stock` : 'In stock'}
              </Badge>
            ) : (
              <Badge variant="outline" className="gap-1.5 border-red-500/40 bg-red-500/10 text-red-600 dark:text-red-400">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                Out of stock
              </Badge>
            )}
          </div>

          <p className="mt-5 leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          {/* Specs */}
          <div className="mt-6 rounded-2xl border bg-muted/40 p-5">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Specifications
            </h2>
            <dl className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex justify-between gap-3 text-sm">
                  <dt className="text-muted-foreground">{spec.label}</dt>
                  <dd className="text-right font-medium">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <Separator className="my-6" />

          {/* Purchase row */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-12 items-center rounded-xl border">
              <button
                className="flex h-full w-11 items-center justify-center transition-colors hover:text-primary disabled:opacity-30"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center font-display font-semibold">
                {quantity}
              </span>
              <button
                className="flex h-full w-11 items-center justify-center transition-colors hover:text-primary disabled:opacity-30"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                disabled={quantity >= product.stock}
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <Button
              size="lg"
              className="h-12 flex-1 min-w-40 font-semibold"
              onClick={handleAdd}
              disabled={!inStock}
            >
              {added ? (
                <>
                  <Check className="mr-2 h-5 w-5" /> Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  {inStock ? 'Add to Cart' : 'Out of Stock'}
                </>
              )}
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-12 font-semibold"
              onClick={() => {
                if (!inStock) return;
                addItem(product, quantity);
                openCart();
              }}
              disabled={!inStock}
            >
              Buy Now
            </Button>
          </div>

          {/* Reassurance */}
          <div className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
            {[
              { icon: Truck, text: 'Free shipping over $150' },
              { icon: RotateCcw, text: '30-day free returns' },
              { icon: ShieldCheck, text: '2-year warranty' },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-2 rounded-xl border px-3 py-2.5 text-muted-foreground"
              >
                <item.icon className="h-4 w-4 shrink-0 text-primary" />
                <span className="text-xs">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-20">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-2xl font-bold">You may also like</h2>
            <Link
              href="/products"
              className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              View all <ChevronLeft className="h-4 w-4 rotate-180" />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
