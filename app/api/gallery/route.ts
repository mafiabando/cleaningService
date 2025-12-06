import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { gallery } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

// GET all gallery items
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const featured = searchParams.get('featured');
    
    let items;
    if (featured === 'true') {
      items = await db.select().from(gallery)
        .where(eq(gallery.featured, true))
        .limit(6);
    } else {
      items = await db.select().from(gallery);
    }
    
    return NextResponse.json(items);
  } catch (error) {
    console.error('Gallery fetch error:', error);
    return NextResponse.json(
      { error: 'Не удалось загрузить галерею' },
      { status: 500 }
    );
  }
}

// POST create new gallery item
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, beforeImage, afterImage, image, featured, active } = body;

    console.log('Gallery POST request:', { title, image, beforeImage, afterImage, featured, active });

    // Проверка: должно быть либо одиночное фото, либо пара До/После
    if (!title || (!image && (!beforeImage || !afterImage))) {
      return NextResponse.json(
        { error: 'Необходимо заполнить название и загрузить фото (одиночное или До/После)' },
        { status: 400 }
      );
    }

    const [item] = await db
      .insert(gallery)
      .values({
        title,
        description: description || null,
        beforeImage: beforeImage || null,
        afterImage: afterImage || null,
        image: image || null,
        featured: featured || false,
        active: active !== false,
      })
      .returning();

    console.log('Gallery item created:', item);
    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    console.error('Gallery creation error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Не удалось создать элемент галереи';
    return NextResponse.json(
      { error: 'Не удалось создать элемент галереи', details: errorMessage },
      { status: 500 }
    );
  }
}
