'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ImageModal } from '@/components/ImageModal';

interface GalleryImage {
  id: number;
  title: string;
  description?: string;
  beforeImage?: string;
  afterImage?: string;
  image?: string;
}

export function GallerySection() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch('/api/gallery?featured=true');
        if (res.ok) {
          const data = await res.json();
          // Фильтруем только активные элементы
          const activeItems = data.filter((item: any) => item.active !== false);
          setImages(activeItems.slice(0, 6)); // Max 6 images
        }
      } catch (error) {
        console.error('Failed to load gallery:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  const openModal = (index: number) => {
    setModalIndex(index);
    setModalOpen(true);
  };

  const getImageUrl = (item: GalleryImage) => {
    return item.image || item.afterImage || item.beforeImage || '';
  };

  const hasBeforeAfter = (item: GalleryImage) => {
    return !!(item.beforeImage && item.afterImage);
  };

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            Фотографии работ
          </h2>
          <div className="text-center text-gray-500">Загрузка...</div>
        </div>
      </section>
    );
  }

  if (images.length === 0) {
    return null;
  }

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <h2 className="text-4xl font-bold text-center mb-4 text-primary">
          Фотографии работ
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Результаты нашей работы - примеры выполненных заказов
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {images.map((item, index) => {
            const imageUrl = getImageUrl(item);
            if (!imageUrl) return null;

            return (
              <div
                key={item.id}
                onClick={() => openModal(index)}
                className="group cursor-pointer relative aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <Image
                  src={imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-[rgba(0,0,0, 0.4)] group-hover:bg-[rgba(0,0,0, 0.4)] transition-all duration-300 flex items-end">
                  <div className="w-full p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                    {item.description && (
                      <p className="text-sm text-gray-200">{item.description}</p>
                    )}
                  </div>
                </div>
                {hasBeforeAfter(item) && (
                  <div className="absolute top-3 right-3 bg-white text-primary px-3 py-1 rounded-full text-sm font-medium shadow-md">
                    До/После
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Link
            href="/gallery"
            className="inline-block px-8 py-4 text-white rounded-lg hover:opacity-90 transition-opacity font-medium text-lg shadow-lg"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            Смотреть все фото
          </Link>
        </div>
      </div>

      {modalOpen && (
        <ImageModal
          images={images}
          currentIndex={modalIndex}
          onClose={() => setModalOpen(false)}
        />
      )}
    </section>
  );
}
