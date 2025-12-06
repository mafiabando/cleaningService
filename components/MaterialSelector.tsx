'use client';

import { useState, useMemo } from 'react';
import { Tabs, Tab } from './ui/Tabs';
import { ServiceCard } from './ServiceCard';
import { ServiceCard as ServiceCardType, MaterialCategory } from '@/types';

interface MaterialSelectorProps {
  services: ServiceCardType[];
}

const tabs: Tab[] = [
  { id: 'soft-furniture', label: 'Мягкая мебель' },
  { id: 'carpets', label: 'Ковры' },
  { id: 'car-interior', label: 'Авто' },
  { id: 'apartment', label: 'Квартиры' },
  { id: 'house', label: 'Дома' },
  { id: 'office', label: 'Офисы' },
  { id: 'special', label: 'Спецуслуги' },
  { id: 'other', label: 'Прочее' },
];

const tabDescriptions: Record<MaterialCategory, string> = {
  'soft-furniture': 'Профессиональная химчистка диванов, кресел, матрасов и другой мягкой мебели.',
  'carpets': 'Глубокая чистка ковров, паласов и коврового покрытия.',
  'car-interior': 'Химчистка салона автомобиля, сидений, потолка и багажника.',
  'apartment': 'Уборка квартир любой площади - от студии до многокомнатных.',
  'house': 'Уборка частных домов и коттеджей любой площади.',
  'office': 'Ежедневная и генеральная уборка офисных помещений.',
  'special': 'Дополнительные услуги: химчистка, мойка окон, уборка после ремонта.',
  'other': 'Дополнительные услуги по уборке и чистке.',
};

export function MaterialSelector({ services }: MaterialSelectorProps) {
  const [activeTab, setActiveTab] = useState<MaterialCategory>('soft-furniture');

  const filteredServices = useMemo(() => {
    return services.filter(service => service.category === activeTab && service.active);
  }, [services, activeTab]);

  return (
    <section className="py-20" style={{ backgroundColor: 'var(--color-background-gray)' }}>
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12" style={{ color: 'var(--color-text)' }}>
          Наши услуги
        </h2>

        {/* Tabs */}
        <div className="mb-8">
          <Tabs
            tabs={tabs}
            activeTab={activeTab}
            onChange={(tabId) => setActiveTab(tabId as MaterialCategory)}
          />
        </div>

        {/* Tab Description */}
        <div className="mb-12 text-center">
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {tabDescriptions[activeTab]}
          </p>
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Услуги для этой категории пока не добавлены
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
