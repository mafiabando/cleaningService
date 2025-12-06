'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface GalleryImage {
  id: number;
  title: string;
  description?: string;
  beforeImage?: string;
  afterImage?: string;
  image?: string;
}

interface ImageModalProps {
  images: GalleryImage[];
  currentIndex: number;
  onClose: () => void;
}

export function ImageModal({ images, currentIndex: initialIndex, onClose }: ImageModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [showBefore, setShowBefore] = useState(true);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    setShowBefore(true);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    setShowBefore(true);
  };

  const currentImage = images[currentIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white text-4xl hover:text-gray-300 z-10"
        aria-label="Закрыть"
      >
        ×
      </button>

      {/* Previous button */}
      <button
        onClick={handlePrev}
        className="absolute left-4 text-white text-6xl hover:text-gray-300 z-10"
        aria-label="Предыдущее"
      >
        ‹
      </button>

      {/* Next button */}
      <button
        onClick={handleNext}
        className="absolute right-4 text-white text-6xl hover:text-gray-300 z-10"
        aria-label="Следующее"
      >
        ›
      </button>

      {/* Image container */}
      <div className="max-w-5xl w-full px-16">
        <div className="relative aspect-[16/9] bg-gray-900 rounded-lg overflow-hidden">
          <Image
            src={
              currentImage.beforeImage && currentImage.afterImage
                ? (showBefore ? currentImage.beforeImage : currentImage.afterImage)
                : (currentImage.image || currentImage.beforeImage || currentImage.afterImage || '')
            }
            alt={currentImage.title}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 80vw"
          />
        </div>

        {/* Info and toggle */}
        <div className="mt-4 text-center">
          <h3 className="text-white text-2xl font-bold mb-2">{currentImage.title}</h3>
          {currentImage.description && (
            <p className="text-gray-300 mb-4">{currentImage.description}</p>
          )}
          
          {currentImage.beforeImage && currentImage.afterImage && (
            <div className="flex gap-2 justify-center">
            <button
              onClick={() => setShowBefore(true)}
              className={`px-6 py-2 rounded-lg transition-colors ${
                showBefore
                  ? 'text-white'
                  : 'bg-gray-700 text-white hover:bg-gray-600'
              }`}
              style={showBefore ? { backgroundColor: 'var(--color-primary)' } : {}}
            >
              До чистки
            </button>
            <button
              onClick={() => setShowBefore(false)}
              className={`px-6 py-2 rounded-lg transition-colors ${
                !showBefore
                  ? 'text-white'
                  : 'bg-gray-700 text-white hover:bg-gray-600'
              }`}
              style={!showBefore ? { backgroundColor: 'var(--color-primary)' } : {}}
            >
              После чистки
            </button>
            </div>
          )}

          <p className="text-gray-400 mt-4">
            {currentIndex + 1} / {images.length}
          </p>
        </div>
      </div>
    </div>
  );
}
