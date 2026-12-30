'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';

const FREE_SHIPPING_THRESHOLD = 150;
const FLAT_SHIPPING_FEE = 12;

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || items.length === 0 ? 0 : FLAT_SHIPPING_FEE;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleCheckout = async () => {
    setLoading(true);
    setError(null);

    try {
      const payload = items.map((item: any) => ({
        name: item.product?.name ?? item.name ?? 'KINETIC Product',
        price: item.product?.price ?? item.price ?? 0,
        image: item.product?.image ?? item.image ?? item.product?.images?.[0] ?? '',
        quantity: item.quantity ?? 1,
      }));

      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: payload }),
      });

      const data = await res.json();

      if (!res.ok || !data.url) {
        throw new Error(data.error || 'Failed to start checkout session.');
      }

      window.location.href = data.url;
    } catch (err: any) {
      setError(err.message || 'Something went wrong during checkout.');
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <ShoppingBag className="h-14 w-14 text-muted-foreground mb-4" />
        <h1 className="text-2xl font-bold tracking-tight mb-2">Your cart is empty</h1>
        <p className="text-muted-foreground mb-6 max-w-sm">
          Looks like you haven&apos;t added anything yet. Browse our latest gear to get started.
        </p>
        <Button asChild>
          <Link href="/products">
            Explore Products
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item: any) => {
            const product = item.product ?? item;
            const id = product.id ?? item.id;
            const name = product.name ?? 'Product';
            const price = Number(product.price ?? 0);
            const image = product.image ?? product.images?.[0] ?? '';
            const quantity = item.quantity ?? 1;

            return (
              <div
                key={id}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-xl border bg-card"
              >
                {image && (
                  <img
                    src={image}
                    alt={name}
                    className="w-24 h-24 object-cover rounded-lg border shrink-0"
                  />
                )}

                <div className="flex-1 min-w-0">
                  <Link
                    href={`/products/${id}`}
                    className="font-semibold hover:underline line-clamp-1"
                  >
                    {name}
                  </Link>
                  <p className="text-sm text-muted-foreground mt-1">
                    ${price.toFixed(2)} each
                  </p>

                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center border rounded-md">
                      <button
                        onClick={() => updateQuantity(id, Math.max(1, quantity - 1))}
                        className="p-2 hover:bg-muted transition"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-sm font-medium">{quantity}</span>
                      <button
                        onClick={() => updateQuantity(id, quantity + 1)}
                        className="p-2 hover:bg-muted transition"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(id)}
                      className="text-sm text-destructive hover:underline flex items-center gap-1"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>

                <div className="font-semibold text-right self-end sm:self-center">
                  ${(price * quantity).toFixed(2)}
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <div className="p-6 rounded-xl border bg-card h-fit space-y-5">
          <h2 className="text-xl font-semibold">Order Summary</h2>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
            </div>
            {remainingForFreeShipping > 0 && (
              <p className="text-xs text-muted-foreground pt-1">
                Add ${remainingForFreeShipping.toFixed(2)} more for free shipping.
              </p>
            )}
          </div>

          <div className="border-t pt-4 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          {error && (
            <p className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg">
              {error}
            </p>
          )}

          <Button
            className="w-full"
            size="lg"
            onClick={handleCheckout}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Redirecting to Stripe...
              </>
            ) : (
              <>
                Proceed to Checkout
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
