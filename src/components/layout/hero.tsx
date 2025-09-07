"use client";

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';

export function Hero() {
  return (
    <section className="relative bg-background">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      <div className="absolute inset-0 dark:opacity-10 opacity-20 bg-[radial-gradient(circle_at_50%_50%,_hsl(var(--primary))_0%,_transparent_40%)]" />

      <div className="container relative z-10 flex min-h-[calc(100vh-3.5rem)] items-center justify-center text-center">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            <TypeAnimation
              sequence={[
                'AI-Powered Precision Agriculture',
                2000,
                'AI-Powered Crop Monitoring',
                2000,
                'AI-Powered Pest Detection',
                2000,
              ]}
              wrapper="span"
              speed={50}
              className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
              repeat={Infinity}
            />
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Harnessing the power of AI to bring sustainable and profitable farming to every Indian farmer.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" className="group">
              Start Analysis <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
