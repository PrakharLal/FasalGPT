"use client";

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';
import { useTranslation } from '@/hooks/use-translation';
import Link from 'next/link';

export function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative bg-background">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      <div className="absolute inset-0 dark:opacity-10 opacity-20 bg-[radial-gradient(circle_at_50%_50%,_hsl(var(--primary))_0%,_transparent_40%)] dark:bg-[radial-gradient(circle_at_50%_50%,_hsl(var(--primary)/0.5)_0%,_transparent_50%)]" />

      <div className="container relative z-10 flex min-h-[calc(100vh-3.5rem)] items-center justify-center text-center">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            <TypeAnimation
              key={t('hero.title.0')}
              sequence={[
                t('hero.title.0'),
                2000,
                t('hero.title.1'),
                2000,
                t('hero.title.2'),
                2000,
              ]}
              wrapper="span"
              speed={50}
              className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
              repeat={Infinity}
            />
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            {t('hero.subtitle')}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="#dashboard">
              <Button size="lg" className="group">
                {t('hero.cta.start')} <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="#features">
                <Button size="lg" variant="outline">
                {t('hero.cta.learnMore')}
                </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
