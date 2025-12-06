import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { faq } from '@/lib/db/schema';
import { eq, asc } from 'drizzle-orm';

// GET all FAQ items
export async function GET() {
  try {
    const items = await db.select().from(faq).orderBy(asc(faq.order), asc(faq.id));
    return NextResponse.json(items);
  } catch (error) {
    console.error('FAQ fetch error:', error);
    return NextResponse.json(
      { error: 'Не удалось загрузить FAQ' },
      { status: 500 }
    );
  }
}

// POST create new FAQ item
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { question, answer, order, active } = body;

    if (!question || !answer) {
      return NextResponse.json(
        { error: 'Необходимо заполнить вопрос и ответ' },
        { status: 400 }
      );
    }

    const [item] = await db
      .insert(faq)
      .values({
        question,
        answer,
        order: order || 0,
        active: active !== false,
      })
      .returning();

    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    console.error('FAQ creation error:', error);
    return NextResponse.json(
      { error: 'Не удалось создать вопрос' },
      { status: 500 }
    );
  }
}
