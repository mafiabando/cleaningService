'use client';

import { useState, useEffect } from 'react';
import { HeroSection } from '@/components/HeroSection';
import { OrderModal } from '@/components/OrderModal';
import { AdvantagesSection } from '@/components/AdvantagesSection';
import { MaterialSelector } from '@/components/MaterialSelector';
import { GallerySection } from '@/components/GallerySection';
import { FAQSection } from '@/components/FAQSection';
import { ServiceCard } from '@/types';

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [services, setServices] = useState<ServiceCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await fetch('/api/services');
      const data = await response.json();
      console.log('Fetched services:', data.length);
      setServices(data);
    } catch (error) {
      console.error('Failed to fetch services:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <HeroSection onOrderClick={() => setIsModalOpen(true)} />
      <AdvantagesSection />
      
      {loading ? (
        <div className="py-20 text-center">
          <p className="text-gray-500">Загрузка услуг...</p>
        </div>
      ) : services.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-gray-500 mb-4">Услуги пока не добавлены</p>
          <p className="text-sm text-gray-400">Добавьте первые услуги через админ-панель</p>
        </div>
      ) : (
        <MaterialSelector services={services} />
      )}

      <GallerySection />

      <FAQSection />

      <OrderModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
}
