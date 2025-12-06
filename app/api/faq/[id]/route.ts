import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { faq } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

type Params = Promise<{ id: string }>;

// GET single FAQ item
export async function GET(request: NextRequest, { params }: { params: Params }) {
  const { id } = await params;
  try {
    const [item] = await db.select().from(faq).where(eq(faq.id, parseInt(id)));
    
    if (!item) {
      return NextResponse.json({ error: 'Вопрос не найден' }, { status: 404 });
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error('FAQ fetch error:', error);
    return NextResponse.json({ error: 'Не удалось загрузить вопрос' }, { status: 500 });
  }
}

// PUT update FAQ item
export async function PUT(request: NextRequest, { params }: { params: Params }) {
  const { id } = await params;
  try {
    const body = await request.json();
    const { question, answer, order, active } = body;

    const [item] = await db
      .update(faq)
      .set({
        question,
        answer,
        order: order || 0,
        active,
        updatedAt: new Date(),
      })
      .where(eq(faq.id, parseInt(id)))
      .returning();

    if (!item) {
      return NextResponse.json({ error: 'Вопрос не найден' }, { status: 404 });
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error('FAQ update error:', error);
    return NextResponse.json({ error: 'Не удалось обновить вопрос' }, { status: 500 });
  }
}

// DELETE FAQ item
export async function DELETE(request: NextRequest, { params }: { params: Params }) {
  const { id } = await params;
  try {
    const [item] = await db
      .delete(faq)
      .where(eq(faq.id, parseInt(id)))
      .returning();

    if (!item) {
      return NextResponse.json({ error: 'Вопрос не найден' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Вопрос удален' });
  } catch (error) {
    console.error('FAQ deletion error:', error);
    return NextResponse.json({ error: 'Не удалось удалить вопрос' }, { status: 500 });
  }
}
