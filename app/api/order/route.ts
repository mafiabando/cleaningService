import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { orders } from '@/lib/db/schema';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, comment, agreeToTerms } = body;

    // Validation
    if (!name || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: 'Некорректное имя' },
        { status: 400 }
      );
    }

    const phoneRegex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
    if (!phoneRegex.test(phone)) {
      return NextResponse.json(
        { success: false, error: 'Некорректный номер телефона' },
        { status: 400 }
      );
    }

    if (!agreeToTerms) {
      return NextResponse.json(
        { success: false, error: 'Необходимо согласие на обработку данных' },
        { status: 400 }
      );
    }

    // Insert order
    const [order] = await db
      .insert(orders)
      .values({
        name: name.trim(),
        phone,
        comment: comment?.trim() || null,
        status: 'new',
      })
      .returning();

    return NextResponse.json({
      success: true,
      orderId: order.id,
      message: 'Заказ успешно создан',
    });
  } catch (error) {
    console.error('Order creation error:', error);
    return NextResponse.json(
      { success: false, error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}
