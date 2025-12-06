'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ImageGallery } from '@/components/ImageGallery';

export default function NewGalleryPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [photoType, setPhotoType] = useState<'single' | 'before-after'>('before-after');
  const [singleImage, setSingleImage] = useState('');
  const [beforeImage, setBeforeImage] = useState('');
  const [afterImage, setAfterImage] = useState('');
  const [featured, setFeatured] = useState(false);
  const [active, setActive] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleFileUpload = async (file: File, type: 'single' | 'before' | 'after') => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      
      if (!response.ok) {
        console.error('Upload failed:', data);
        throw new Error(data.error || 'Upload failed');
      }

      const imageUrl = data.path || data.url;
      if (!imageUrl) {
        throw new Error('No image URL returned');
      }

      if (type === 'single') {
        setSingleImage(imageUrl);
      } else if (type === 'before') {
        setBeforeImage(imageUrl);
      } else {
        setAfterImage(imageUrl);
      }
    } catch (error) {
      console.error('Upload error:', error);
      const message = error instanceof Error ? error.message : 'Не удалось загрузить изображение';
      alert(message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title) {
      alert('Введите название');
      return;
    }

    if (photoType === 'single' && !singleImage) {
      alert('Загрузите фото');
      return;
    }

    if (photoType === 'before-after' && (!beforeImage || !afterImage)) {
      alert('Загрузите оба фото (До и После)');
      return;
    }

    setSaving(true);

    try {
      const payload = {
        title,
        description: description || null,
        image: photoType === 'single' ? singleImage : null,
        beforeImage: photoType === 'before-after' ? beforeImage : null,
        afterImage: photoType === 'before-after' ? afterImage : null,
        featured,
        active,
      };

      console.log('Sending gallery item:', payload);

      const response = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      console.log('Response:', data);

      if (!response.ok) {
        throw new Error(data.error || data.details || 'Failed to create gallery item');
      }

      alert('Фото добавлено');
      router.push('/admin/gallery');
    } catch (error) {
      console.error('Save error:', error);
      const message = error instanceof Error ? error.message : 'Не удалось сохранить';
      alert(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-primary">Добавить фото</h1>
          <Link
            href="/admin/gallery"
            className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            Назад
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Название <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Например: Химчистка дивана из велюра"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Описание
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              rows={3}
              placeholder="Краткое описание работы"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Тип фотографии <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setPhotoType('single')}
                className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                  photoType === 'single'
                    ? 'text-white'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                }`}
                style={photoType === 'single' ? { backgroundColor: 'var(--color-primary)', borderColor: 'var(--color-primary)' } : {}}
              >
                📷 Одно фото
              </button>
              <button
                type="button"
                onClick={() => setPhotoType('before-after')}
                className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                  photoType === 'before-after'
                    ? 'text-white'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                }`}
                style={photoType === 'before-after' ? { backgroundColor: 'var(--color-primary)', borderColor: 'var(--color-primary)' } : {}}
              >
                🔄 До / После
              </button>
            </div>
          </div>

          {photoType === 'single' ? (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Фото <span className="text-red-500">*</span>
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                {singleImage ? (
                  <div className="space-y-4">
                    <img
                      src={singleImage}
                      alt="Фото работы"
                      className="mx-auto max-h-64 rounded"
                    />
                    <button
                      type="button"
                      onClick={() => setSingleImage('')}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Удалить
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload(file, 'single');
                      }}
                      className="hidden"
                      id="single-upload"
                    />
                    <label
                      htmlFor="single-upload"
                      className="cursor-pointer inline-block px-4 py-2 text-white rounded-lg hover:opacity-90"
                      style={{ backgroundColor: 'var(--color-primary)' }}
                    >
                      {uploading ? 'Загрузка...' : 'Выбрать файл'}
                    </label>
                  </>
                )}
              </div>
              <ImageGallery
                onSelect={(path) => setSingleImage(path)}
                selectedImage={singleImage}
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Фото ДО <span className="text-red-500">*</span>
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                {beforeImage ? (
                  <div className="space-y-4">
                    <img
                      src={beforeImage}
                      alt="До чистки"
                      className="mx-auto max-h-48 rounded"
                    />
                    <button
                      type="button"
                      onClick={() => setBeforeImage('')}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Удалить
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload(file, 'before');
                      }}
                      className="hidden"
                      id="before-upload"
                    />
                    <label
                      htmlFor="before-upload"
                      className="cursor-pointer inline-block px-4 py-2 text-white rounded-lg hover:opacity-90"
                      style={{ backgroundColor: 'var(--color-primary)' }}
                    >
                      {uploading ? 'Загрузка...' : 'Выбрать файл'}
                    </label>
                  </>
                )}
              </div>
              <ImageGallery
                onSelect={(path) => setBeforeImage(path)}
                selectedImage={beforeImage}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Фото ПОСЛЕ <span className="text-red-500">*</span>
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                {afterImage ? (
                  <div className="space-y-4">
                    <img
                      src={afterImage}
                      alt="После чистки"
                      className="mx-auto max-h-48 rounded"
                    />
                    <button
                      type="button"
                      onClick={() => setAfterImage('')}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Удалить
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload(file, 'after');
                      }}
                      className="hidden"
                      id="after-upload"
                    />
                    <label
                      htmlFor="after-upload"
                      className="cursor-pointer inline-block px-4 py-2 text-white rounded-lg hover:opacity-90"
                      style={{ backgroundColor: 'var(--color-primary)' }}
                    >
                      {uploading ? 'Загрузка...' : 'Выбрать файл'}
                    </label>
                  </>
                )}
              </div>
              <ImageGallery
                onSelect={(path) => setAfterImage(path)}
                selectedImage={afterImage}
              />
            </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 mb-6">
            <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="w-5 h-5 rounded"
                style={{ accentColor: 'var(--color-primary)' }}
              />
              <span className="text-sm font-medium text-gray-700">Активно (показывать на сайте)</span>
            </label>

            <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-5 h-5 rounded"
                style={{ accentColor: 'var(--color-primary)' }}
              />
              <span className="text-sm font-medium text-gray-700">⭐ Показывать на главной (макс. 6)</span>
            </label>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={saving || uploading}
              className="flex-1 py-3 text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              {saving ? 'Сохранение...' : 'Добавить фото'}
            </button>
            <Link
              href="/admin/gallery"
              className="px-8 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors font-medium"
            >
              Отмена
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
