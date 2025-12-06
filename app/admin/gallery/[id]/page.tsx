'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { ImageGallery } from '@/components/ImageGallery';

interface GalleryItem {
  id: number;
  title: string;
  description?: string;
  beforeImage: string;
  afterImage: string;
  featured: boolean;
  active: boolean;
}

export default function EditGalleryPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [beforeImage, setBeforeImage] = useState('');
  const [afterImage, setAfterImage] = useState('');
  const [featured, setFeatured] = useState(false);
  const [active, setActive] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchGalleryItem();
  }, [id]);

  const fetchGalleryItem = async () => {
    try {
      const response = await fetch(`/api/gallery/${id}`);
      if (!response.ok) throw new Error('Failed to fetch');
      
      const data: GalleryItem = await response.json();
      setTitle(data.title);
      setDescription(data.description || '');
      setBeforeImage(data.beforeImage);
      setAfterImage(data.afterImage);
      setFeatured(data.featured);
      setActive(data.active);
    } catch (error) {
      console.error('Fetch error:', error);
      alert('Не удалось загрузить данные');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (file: File, type: 'before' | 'after') => {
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

      if (type === 'before') {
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

    if (!title || !beforeImage || !afterImage) {
      alert('Заполните все обязательные поля');
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`/api/gallery/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description: description || null,
          beforeImage,
          afterImage,
          featured,
          active,
        }),
      });

      if (!response.ok) throw new Error('Failed to update');

      alert('Изменения сохранены');
      router.push('/admin/gallery');
    } catch (error) {
      console.error('Save error:', error);
      alert('Не удалось сохранить');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex items-center justify-center">
        <p className="text-gray-500">Загрузка...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-primary">Редактировать фото</h1>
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
            />
          </div>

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
                currentImage={beforeImage}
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
                currentImage={afterImage}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="w-5 h-5 rounded"
                style={{ accentColor: 'var(--color-primary)' }}
              />
              <span className="text-sm font-medium text-gray-700">Активно</span>
            </label>

            <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-5 h-5 rounded"
                style={{ accentColor: 'var(--color-primary)' }}
              />
              <span className="text-sm font-medium text-gray-700">⭐ На главной</span>
            </label>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={saving || uploading}
              className="flex-1 py-3 text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              {saving ? 'Сохранение...' : 'Сохранить изменения'}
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
