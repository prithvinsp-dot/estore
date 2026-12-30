'use client';

import { useState } from 'react';
import {
  Truck,
  ShieldCheck,
  BadgeCheck,
  Send,
  CheckCircle2,
  Twitter,
  Instagram,
  Github,
  Mail,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const perks = [
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'On all orders over $150, delivered in 2-4 days.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Checkout',
    description: '256-bit encrypted payments. Your data stays yours.',
  },
  {
    icon: BadgeCheck,
    title: '2-Year Warranty',
    description: 'Every product covered, no fine-print games.',
  },
];

export function ValueProps() {
  return (
    <section className="border-y bg-muted/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:px-8">
        {perks.map((perk) => (
          <div key={perk.title} className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <perk.icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold">{perk.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {perk.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
  };

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.35) 0, transparent 45%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.25) 0, transparent 45%)',
            }}
          />
          <div className="relative mx-auto max-w-xl">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Join the KINETIC list
            </h2>
            <p className="mt-2 text-sm leading-relaxed opacity-90">
              Early drops, restock alerts and setup inspiration. One email a
              month, never spam.
            </p>
            {subscribed ? (
              <div className="mx-auto mt-6 flex items-center justify-center gap-2 rounded-xl bg-background/15 px-4 py-3 text-sm font-medium backdrop-blur">
                <CheckCircle2 className="h-4 w-4" />
                You&apos;re in. Watch your inbox for the next drop.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row"
              >
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-11 border-transparent bg-background/95 text-foreground placeholder:text-muted-foreground"
                  aria-label="Email address"
                />
                <Button
                  type="submit"
                  variant="secondary"
                  className="h-11 shrink-0 font-semibold"
                >
                  Subscribe <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            )}
            {error && !subscribed && (
              <p className="mt-2 text-xs font-medium text-red-100">{error}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FooterSocial() {
  return (
    <div className="flex items-center gap-2">
      {[Twitter, Instagram, Github, Mail].map((Icon, i) => (
        <span
          key={i}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <Icon className="h-4 w-4" />
        </span>
      ))}
    </div>
  );
}
