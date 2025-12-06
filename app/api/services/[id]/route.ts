import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { services } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

type Params = Promise<{ id: string }>;

// GET single service
export async function GET(request: NextRequest, { params }: { params: Params }) {
  const { id } = await params;
  try {
    const [service] = await db.select().from(services).where(eq(services.id, parseInt(id)));
    
    if (!service) {
      return NextResponse.json({ error: 'Услуга не найдена' }, { status: 404 });
    }

    return NextResponse.json(service);
  } catch (error) {
    console.error('Service fetch error:', error);
    return NextResponse.json({ error: 'Не удалось загрузить услугу' }, { status: 500 });
  }
}

// PUT update service
export async function PUT(request: NextRequest, { params }: { params: Params }) {
  const { id } = await params;
  try {
    const body = await request.json();
    const { category, title, description, price, priceFormatted, image, note, active } = body;

    console.log('Updating service:', { id, category, title, price, priceFormatted, image: image || 'no image' });

    const [service] = await db
      .update(services)
      .set({
        category,
        title,
        description: description || null,
        price,
        priceFormatted,
        image: image || null,
        note: note || null,
        active,
        updatedAt: new Date(),
      })
      .where(eq(services.id, parseInt(id)))
      .returning();

    if (!service) {
      return NextResponse.json({ error: 'Услуга не найдена' }, { status: 404 });
    }

    console.log('Service updated:', service);
    return NextResponse.json(service);
  } catch (error) {
    console.error('Service update error:', error);
    return NextResponse.json({ error: 'Не удалось обновить услугу' }, { status: 500 });
  }
}

// DELETE service
export async function DELETE(request: NextRequest, { params }: { params: Params }) {
  const { id } = await params;
  try {
    const [service] = await db
      .delete(services)
      .where(eq(services.id, parseInt(id)))
      .returning();

    if (!service) {
      return NextResponse.json({ error: 'Услуга не найдена' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Услуга удалена' });
  } catch (error) {
    console.error('Service deletion error:', error);
    return NextResponse.json({ error: 'Не удалось удалить услугу' }, { status: 500 });
  }
}
