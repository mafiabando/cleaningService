'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface ImageGalleryProps {
  onSelect: (url: string) => void;
  currentImage?: string;
  selectedImage?: string;
}

export function ImageGallery({ onSelect, currentImage, selectedImage }: ImageGalleryProps) {
  const [images, setImages] = useState<Array<{ name: string; url: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUrl, setSelectedUrl] = useState(selectedImage || currentImage || '');

  useEffect(() => {
    setSelectedUrl(selectedImage || currentImage || '');
  }, [selectedImage, currentImage]);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const response = await fetch('/api/uploads');
      if (response.ok) {
        const data = await response.json();
        setImages(data);
      }
    } catch (error) {
      console.error('Failed to fetch images:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (url: string) => {
    setSelectedUrl(url);
    onSelect(url);
  };

  if (loading) {
    return <div className="text-center py-4 text-gray-500">Загрузка изображений...</div>;
  }

  if (images.length === 0) {
    return (
      <div className="text-center py-4 text-gray-500">
        Нет загруженных изображений. Загрузите первое изображение выше.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-gray-700">
        Или выберите из уже загруженных ({images.length}):
      </p>
      <div className="grid grid-cols-4 gap-3 max-h-64 overflow-y-auto p-2 border border-gray-200 rounded-lg">
        {images.map((img) => (
          <div
            key={img.url}
            onClick={() => handleSelect(img.url)}
            className={`relative aspect-square cursor-pointer rounded-lg overflow-hidden border-2 transition-all hover:scale-105 ${
              selectedUrl === img.url
                ? 'border-green-500 ring-2 ring-green-200'
                : 'border-gray-200 hover:border-blue-400'
            }`}
          >
            <Image
              src={img.url}
              alt={img.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 25vw, 10vw"
            />
            {selectedUrl === img.url && (
              <div className="absolute inset-0 bg-green-500 bg-opacity-20 flex items-center justify-center">
                <div className="bg-green-500 text-white rounded-full p-1">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
