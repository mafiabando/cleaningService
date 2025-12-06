import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { gallery } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

type Params = Promise<{ id: string }>;

// GET single gallery item
export async function GET(request: NextRequest, { params }: { params: Params }) {
  const { id } = await params;
  try {
    const [item] = await db.select().from(gallery).where(eq(gallery.id, parseInt(id)));
    
    if (!item) {
      return NextResponse.json({ error: 'Элемент не найден' }, { status: 404 });
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error('Gallery fetch error:', error);
    return NextResponse.json({ error: 'Не удалось загрузить элемент' }, { status: 500 });
  }
}

// PUT update gallery item
export async function PUT(request: NextRequest, { params }: { params: Params }) {
  const { id } = await params;
  try {
    const body = await request.json();
    const { title, description, beforeImage, afterImage, image, featured, active } = body;

    const [item] = await db
      .update(gallery)
      .set({
        title,
        description: description || null,
        beforeImage: beforeImage || null,
        afterImage: afterImage || null,
        image: image || null,
        featured,
        active,
        updatedAt: new Date(),
      })
      .where(eq(gallery.id, parseInt(id)))
      .returning();

    if (!item) {
      return NextResponse.json({ error: 'Элемент не найден' }, { status: 404 });
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error('Gallery update error:', error);
    return NextResponse.json({ error: 'Не удалось обновить элемент' }, { status: 500 });
  }
}

// DELETE gallery item
export async function DELETE(request: NextRequest, { params }: { params: Params }) {
  const { id } = await params;
  try {
    const [item] = await db
      .delete(gallery)
      .where(eq(gallery.id, parseInt(id)))
      .returning();

    if (!item) {
      return NextResponse.json({ error: 'Элемент не найден' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Элемент удален' });
  } catch (error) {
    console.error('Gallery deletion error:', error);
    return NextResponse.json({ error: 'Не удалось удалить элемент' }, { status: 500 });
  }
}
