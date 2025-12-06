'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ImageModal } from '@/components/ImageModal';

interface GalleryImage {
  id: number;
  title: string;
  description?: string;
  beforeImage?: string;
  afterImage?: string;
  image?: string;
}

export default function GalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch('/api/gallery');
        if (res.ok) {
          const data = await res.json();
          setImages(data);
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

  return (
    <div className="min-h-screen bg-gray-50" style={{ paddingTop: '80px' }}>
      <div className="container-custom py-12">
        <h1 className="text-5xl font-bold text-center mb-4 text-primary">
          Галерея работ
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto text-lg">
          Здесь собраны все фотографии результатов нашей работы. Нажмите на любое фото, чтобы увидеть полное сравнение «До» и «После»
        </p>

        {loading ? (
          <div className="text-center text-gray-500 py-20">Загрузка...</div>
        ) : images.length === 0 ? (
          <div className="text-center text-gray-500 py-20">
            Фотографий пока нет
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {images.map((item, index) => {
              const imageUrl = getImageUrl(item);
              if (!imageUrl) return null;

              return (
                <div
                  key={item.id}
                  onClick={() => openModal(index)}
                  className="group cursor-pointer relative aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all"
                >
                  <Image
                    src={imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                      {item.description && (
                        <p className="text-sm text-gray-200 line-clamp-2">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                  {hasBeforeAfter(item) && (
                    <div className="absolute top-3 right-3 bg-white text-primary px-3 py-1 rounded-full text-xs font-medium shadow-md">
                      До/После
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {modalOpen && (
        <ImageModal
          images={images}
          currentIndex={modalIndex}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
