'use client';

import Link from 'next/link';
import { XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CheckoutCancelPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <XCircle className="h-16 w-16 text-amber-500 mb-4" />
      <h1 className="text-3xl font-bold tracking-tight mb-2">Checkout Canceled</h1>
      <p className="text-muted-foreground max-w-md mb-6">
        No worries—your cart is still saved. You can review your items and try again whenever you&apos;re ready.
      </p>
      <Button asChild>
        <Link href="/cart">Return to Cart</Link>
      </Button>
    </div>
  );
}
