'use client';

import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <CheckCircle2 className="h-16 w-16 text-emerald-500 mb-4" />
      <h1 className="text-3xl font-bold tracking-tight mb-2">Order Confirmed!</h1>
      <p className="text-muted-foreground max-w-md mb-6">
        Your Stripe test payment went through successfully. Thank you for shopping with KINETIC.
      </p>
      <div className="flex gap-3">
        <Button asChild>
          <Link href="/products">Continue Shopping</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/">Back Home</Link>
        </Button>
      </div>
    </div>
  );
}
