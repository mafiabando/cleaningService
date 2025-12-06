'use client';

import Image from 'next/image';
import { Button } from './ui/Button';

interface HeroSectionProps {
  onOrderClick: () => void;
}

export function HeroSection({ onOrderClick }: HeroSectionProps) {
  return (
    <section className="md:h-[550px] relative h-[calc(100vh-80px)] flex items-center">
      {/* Background Image */}
      <div className="z-0">
        <Image
          src="/hero.jpg"
          alt="Химчистка диванов"
          fill
          className="object-cover brightness-[0.85]" style={{objectPosition: "right"}}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Химчистка диванов
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8">
            Удаляем пятна и выводим запахи с двойной гарантией!
          </p>
          <Button
            size="lg"
            onClick={onOrderClick}
            className="shadow-xl hover:shadow-2xl"
          >
            Вызвать мастера
          </Button>
        </div>
      </div>
    </section>
  );
}
