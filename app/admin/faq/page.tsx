'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  order: number;
  active: boolean;
}

export default function AdminFAQPage() {
  const [items, setItems] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFAQ();
  }, []);

  const fetchFAQ = async () => {
    try {
      const response = await fetch('/api/faq');
      const data = await response.json();
      setItems(data);
    } catch (error) {
      console.error('Failed to fetch FAQ:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Удалить этот вопрос?')) return;

    try {
      const response = await fetch(`/api/faq/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        alert('Вопрос удален');
        fetchFAQ();
      } else {
        alert('Не удалось удалить');
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Не удалось удалить');
    }
  };

  const toggleActive = async (item: FAQItem) => {
    try {
      const response = await fetch(`/api/faq/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...item,
          active: !item.active,
        }),
      });

      if (response.ok) {
        fetchFAQ();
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
          <h1 className="text-3xl font-bold text-primary">Вопросы-Ответы (FAQ)</h1>
          <div className="flex gap-4">
            <Link
              href="/admin/faq/new"
              className="px-6 py-2 text-white rounded-lg hover:opacity-90 transition-opacity"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              + Добавить вопрос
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
            <p className="text-gray-500 mb-4">Вопросов пока нет</p>
            <Link
              href="/admin/faq/new"
              className="inline-block px-6 py-2 text-white rounded-lg hover:opacity-90 transition-opacity"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              Добавить первый вопрос
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Порядок
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Вопрос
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
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.order}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{item.question}</div>
                      <div className="text-sm text-gray-500 line-clamp-2">{item.answer}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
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
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex gap-2">
                        <Link
                          href={`/admin/faq/${item.id}`}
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
