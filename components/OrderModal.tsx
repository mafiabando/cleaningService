'use client';

import { useState } from 'react';
import { Modal } from './ui/Modal';
import { Input } from './ui/Input';
import { Textarea } from './ui/Textarea';
import { Checkbox } from './ui/Checkbox';
import { Button } from './ui/Button';
import { OrderForm } from '@/types';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OrderModal({ isOpen, onClose }: OrderModalProps) {
  const [formData, setFormData] = useState<OrderForm>({
    name: '',
    phone: '',
    comment: '',
    agreeToTerms: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof OrderForm, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof OrderForm, string>> = {};

    if (formData.name.trim().length < 2) {
      newErrors.name = 'Введите корректное имя';
    }

    const phoneRegex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Введите корректный номер телефона';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'Необходимо согласие на обработку данных';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit order');
      }

      setStatus('success');
      setTimeout(() => {
        onClose();
        setFormData({ name: '', phone: '', comment: '', agreeToTerms: false });
        setStatus('idle');
        setErrors({});
      }, 2000);
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Вызвать мастера">
      <p className="text-gray-600 mb-6">
        Отправьте ваш телефон и мы свяжемся с вами для уточнения деталей заказа!
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Ваше имя"
          placeholder="Введите ваше имя"
          value={formData.name}
          onChange={(value) => setFormData({ ...formData, name: value })}
          error={errors.name}
        />

        <Input
          label="Телефон"
          type="tel"
          mask="phone"
          placeholder="+7 (000) 000-00-00"
          value={formData.phone}
          onChange={(value) => setFormData({ ...formData, phone: value })}
          error={errors.phone}
        />

        <Textarea
          label="Комментарий к заказу"
          placeholder="Опишите ваш заказ (необязательно)"
          value={formData.comment}
          onChange={(value) => setFormData({ ...formData, comment: value })}
        />

        <Checkbox
          checked={formData.agreeToTerms}
          onChange={(checked) => setFormData({ ...formData, agreeToTerms: checked })}
          error={errors.agreeToTerms}
        >
          Даю{' '}
          <a href="/privacy" className="text-[#FF6633] hover:underline">
            согласие на обработку своих персональных данных
          </a>
        </Checkbox>

        <Button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full"
          size="lg"
        >
          {status === 'submitting' ? 'Отправка...' : 'Отправить'}
        </Button>

        {status === 'success' && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-center">
            Спасибо! Мы свяжемся с вами в ближайшее время.
          </div>
        )}

        {status === 'error' && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-center">
            Произошла ошибка. Попробуйте позже или позвоните нам.
          </div>
        )}
      </form>
    </Modal>
  );
}
