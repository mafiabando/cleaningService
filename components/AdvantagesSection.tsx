import Image from 'next/image';
import { advantages } from '@/data/advantages';

export function AdvantagesSection() {
  return (
    <section className="py-20" style={{ backgroundColor: 'var(--color-background-gray)' }}>
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16" style={{ color: 'var(--color-text)' }}>
          Double Clean — выездная химчистка мягкой мебели
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map((advantage) => (
            <div
              key={advantage.id}
              className="flex flex-col items-center text-center group"
            >
              {/* Icon Circle */}
              <div className="relative w-32 h-32 mb-6 rounded-full overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <Image
                  src={advantage.icon}
                  alt={advantage.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
                {advantage.title}
              </h3>

              {/* Description */}
              <p className="leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {advantage.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
