import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { services } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

// GET all services
export async function GET() {
  try {
    const allServices = await db.select().from(services);
    return NextResponse.json(allServices);
  } catch (error) {
    console.error('Services fetch error:', error);
    return NextResponse.json(
      { error: 'Не удалось загрузить услуги' },
      { status: 500 }
    );
  }
}

// POST create new service
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { category, title, description, price, priceFormatted, image, note } = body;

    console.log('Creating service:', { category, title, price, priceFormatted, image: image || 'no image' });

    // Validation
    if (!category || !title || !price || !priceFormatted) {
      return NextResponse.json(
        { error: 'Необходимо заполнить обязательные поля' },
        { status: 400 }
      );
    }

    const [service] = await db
      .insert(services)
      .values({
        category,
        title,
        description: description || null,
        price,
        priceFormatted,
        image: image || null,
        note: note || null,
        active: true,
      })
      .returning();

    console.log('Service created:', service);
    return NextResponse.json(service, { status: 201 });
  } catch (error) {
    console.error('Service creation error:', error);
    return NextResponse.json(
      { error: 'Не удалось создать услугу' },
      { status: 500 }
    );
  }
}
