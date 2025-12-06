'use client';

import { useState, useEffect, ChangeEvent, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { MaterialCategory } from '@/types';
import { ImageGallery } from '@/components/ImageGallery';

type Params = Promise<{ id: string }>;

export default function EditServicePage({ params }: { params: Params }) {
  const { id } = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>('');
  
  const [formData, setFormData] = useState({
    category: 'soft-furniture' as MaterialCategory,
    title: '',
    description: '',
    price: '',
    priceFormatted: '',
    image: '',
    note: '',
    active: true,
  });

  useEffect(() => {
    fetchService();
  }, [id]);

  const fetchService = async () => {
    try {
      const response = await fetch(`/api/services/${id}`);
      if (response.ok) {
        const data = await response.json();
        setFormData({
          category: data.category,
          title: data.title,
          description: data.description || '',
          price: data.price.toString(),
          priceFormatted: data.priceFormatted,
          image: data.image || '',
          note: data.note || '',
          active: data.active,
        });
        if (data.image) {
          setImagePreview(data.image);
        }
      }
    } catch (error) {
      console.error('Fetch error:', error);
    } finally {
      setFetching(false);
    }
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formDataUpload = new FormData();
    formDataUpload.append('file', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formDataUpload,
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Image uploaded:', data);
        setFormData(prev => ({ ...prev, image: data.url }));
        setImagePreview(data.url);
      } else {
        const errorData = await response.json();
        console.error('Upload failed:', errorData);
        alert('Не удалось загрузить изображение');
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Ошибка при загрузке');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.price) {
      alert('Заполните обязательные поля');
      return;
    }

    setLoading(true);

    const payload = {
      ...formData,
      price: parseInt(formData.price),
    };
    console.log('Updating service with data:', payload);

    try {
      const response = await fetch(`/api/services/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        router.push('/admin/services');
      } else {
        alert('Не удалось обновить услугу');
      }
    } catch (error) {
      console.error('Update error:', error);
      alert('Произошла ошибка');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Загрузка...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Link href="/admin/services" className="text-gray-600 hover:text-gray-900">
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <h1 className="text-3xl font-bold" style={{ color: 'var(--color-text)' }}>
              Редактировать услугу
            </h1>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Категория *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as MaterialCategory })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00C9CC] focus:border-transparent"
                required
              >
                <option value="soft-furniture">Мягкая мебель</option>
                <option value="carpets">Ковры</option>
                <option value="car-interior">Авто</option>
                <option value="apartment">Квартиры</option>
                <option value="house">Дома</option>
                <option value="office">Офисы</option>
                <option value="special">Спецуслуги</option>
                <option value="other">Прочее</option>
              </select>
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Название *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00C9CC] focus:border-transparent"
                placeholder="Диван прямой"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Описание
              </label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00C9CC] focus:border-transparent"
                placeholder="ширина с подлокотниками до 140 см"
              />
            </div>

            {/* Price */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Цена (₽) *
                </label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00C9CC] focus:border-transparent"
                  placeholder="1000"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Цена (текст) *
                </label>
                <input
                  type="text"
                  value={formData.priceFormatted}
                  onChange={(e) => setFormData({ ...formData, priceFormatted: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00C9CC] focus:border-transparent"
                  placeholder="1000 рублей"
                  required
                />
              </div>
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Изображение (PNG/JPG/WEBP)
              </label>
              <div className="space-y-4">
                {imagePreview && (
                  <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden border-2 border-green-500">
                    <Image
                      src={imagePreview}
                      alt="Preview"
                      fill
                      className="object-contain"
                    />
                    <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      ✓ Выбрано
                    </div>
                  </div>
                )}
                
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Загрузить новое изображение:</p>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg,image/webp"
                    onChange={handleImageUpload}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00C9CC] focus:border-transparent"
                    disabled={uploading}
                  />
                  {uploading && (
                    <p className="text-sm text-blue-600 font-medium mt-2">⏳ Загрузка изображения...</p>
                  )}
                </div>

                <ImageGallery 
                  onSelect={(url) => {
                    setFormData(prev => ({ ...prev, image: url }));
                    setImagePreview(url);
                  }}
                  currentImage={formData.image}
                />

                {formData.image && (
                  <p className="text-sm text-green-600 font-medium">✓ Изображение: {formData.image}</p>
                )}
              </div>
            </div>

            {/* Note */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Примечание (для tooltip)
              </label>
              <textarea
                value={formData.note}
                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00C9CC] focus:border-transparent"
                rows={3}
                placeholder="Среднее время работ: 1 час..."
              />
            </div>

            {/* Active */}
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={formData.active}
                onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                className="w-4 h-4 text-[#00C9CC] border-gray-300 rounded focus:ring-[#00C9CC]"
              />
              <label className="ml-2 text-sm text-gray-700">
                Активна
              </label>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading || uploading}
                className="flex-1 text-white py-3 rounded-lg transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: 'var(--color-primary)' }}
                onMouseEnter={(e) => !loading && !uploading && (e.currentTarget.style.backgroundColor = 'var(--color-primary-dark)')}
                onMouseLeave={(e) => !loading && !uploading && (e.currentTarget.style.backgroundColor = 'var(--color-primary)')}
              >
                {loading ? 'Сохранение...' : 'Сохранить изменения'}
              </button>
              <Link
                href="/admin/services"
                className="px-8 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition-colors font-semibold text-center"
              >
                Отмена
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
