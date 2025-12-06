'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ServiceCard as ServiceCardType } from '@/types';
import { Tooltip } from './ui/Tooltip';

interface ServiceCardProps {
  service: ServiceCardType;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div 
      className="bg-white rounded-lg mx-5 pb-6 pt-0 hover:shadow-lg transition-shadow duration-300"
      style={{ border: '1px solid var(--color-border)' }}
    >
      {/* Image */}
      <div 
        className="rounded-lg mb-4 flex items-center justify-center relative"
        style={{ backgroundColor: '#fff' }}
      >
        {service.image ? (
          <Image
            src={service.image}
            alt={service.title}
            width={200}
            height={200}
            className="object-contain max-h-50"
          />
        ) : (
          <div className="text-gray-400 text-sm">Нет изображения</div>
        )}
      </div>

      {/* Content */}
      <div className="space-y-3 text-center">
        <h3 className="text-lg font-semibold" style={{ color: 'var(--color-text)' }}>
          {service.title}
        </h3>

        <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          {service.description}
        </p>

        <p className="text-2xl font-bold" style={{ color: 'var(--color-primary)' }}>
          {service.priceFormatted}
        </p>

        {/* Button with Tooltip */}
        <div className="relative">
          <button
            className="rounded-full px-6 py-2 text-sm transition-colors duration-200"
            style={{
              border: '1px solid var(--color-primary)',
              color: 'var(--color-primary)',
            }}
            onMouseEnter={(e) => {
              service.note && setShowTooltip(true);
              e.currentTarget.style.backgroundColor = 'var(--color-primary)';
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              setShowTooltip(false);
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = 'var(--color-primary)';
            }}
          >
            полная информация
          </button>

          {service.note && showTooltip && (
            <div className="absolute bottom-full left-0 mb-2 w-64">
              <Tooltip content={service.note} position="top" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
