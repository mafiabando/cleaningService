'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface GalleryItem {
  id: number;
  title: string;
  description?: string;
  beforeImage?: string;
  afterImage?: string;
  image?: string;
  featured: boolean;
  active: boolean;
}

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const response = await fetch('/api/gallery');
      const data = await response.json();
      setItems(data);
    } catch (error) {
      console.error('Failed to fetch gallery:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Удалить этот элемент?')) return;

    try {
      const response = await fetch(`/api/gallery/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        alert('Элемент удален');
        fetchGallery();
      } else {
        alert('Не удалось удалить элемент');
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Не удалось удалить элемент');
    }
  };

  const toggleFeatured = async (item: GalleryItem) => {
    try {
      const response = await fetch(`/api/gallery/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...item,
          featured: !item.featured,
        }),
      });

      if (response.ok) {
        fetchGallery();
      } else {
        alert('Не удалось обновить');
      }
    } catch (error) {
      console.error('Update error:', error);
      alert('Не удалось обновить');
    }
  };

  const toggleActive = async (item: GalleryItem) => {
    try {
      const response = await fetch(`/api/gallery/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...item,
          active: !item.active,
        }),
      });

      if (response.ok) {
        fetchGallery();
      } else {
        alert('Не удалось обновить');
      }
    } catch (error) {
      console.error('Update error:', error);
      alert('Не удалось обновить');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-primary">Галерея работ</h1>
          <div className="flex gap-4">
            <Link
              href="/admin/gallery/new"
              className="px-6 py-2 text-white rounded-lg hover:opacity-90 transition-opacity"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              + Добавить фото
            </Link>
            <Link
              href="/admin"
              className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              Назад
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-500">Загрузка...</div>
        ) : items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 mb-4">Фотографий пока нет</p>
            <Link
              href="/admin/gallery/new"
              className="inline-block px-6 py-2 text-white rounded-lg hover:opacity-90 transition-opacity"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              Добавить первое фото
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Фото
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Название
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Статус
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {items.map((item) => (
                  <tr key={item.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex gap-2">
                        {item.image ? (
                          <div className="relative w-20 h-20 bg-gray-100 rounded">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              className="object-cover rounded"
                              sizes="80px"
                            />
                          </div>
                        ) : (
                          <>
                            {item.beforeImage && (
                              <div className="relative w-20 h-20 bg-gray-100 rounded">
                                <Image
                                  src={item.beforeImage}
                                  alt="До"
                                  fill
                                  className="object-cover rounded"
                                  sizes="80px"
                                />
                              </div>
                            )}
                            {item.afterImage && (
                              <div className="relative w-20 h-20 bg-gray-100 rounded">
                                <Image
                                  src={item.afterImage}
                                  alt="После"
                                  fill
                                  className="object-cover rounded"
                                  sizes="80px"
                                />
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{item.title}</div>
                      {item.description && (
                        <div className="text-sm text-gray-500 line-clamp-2">{item.description}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col gap-1">
                        <button
                          onClick={() => toggleActive(item)}
                          className={`px-3 py-1 text-xs rounded-full ${
                            item.active
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {item.active ? 'Активно' : 'Неактивно'}
                        </button>
                        <button
                          onClick={() => toggleFeatured(item)}
                          className={`px-3 py-1 text-xs rounded-full ${
                            item.featured
                              ? 'text-white'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                          style={item.featured ? { backgroundColor: 'var(--color-primary)' } : {}}
                        >
                          {item.featured ? '⭐ На главной' : 'В галерее'}
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex gap-2">
                        <Link
                          href={`/admin/gallery/${item.id}`}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          Редактировать
                        </Link>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Удалить
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
