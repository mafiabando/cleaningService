import { NextResponse } from 'next/server';
import { readdir } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';

export async function GET() {
  try {
    const uploadsDir = join(process.cwd(), 'public', 'uploads');
    
    if (!existsSync(uploadsDir)) {
      return NextResponse.json([]);
    }

    const files = await readdir(uploadsDir);
    
    // Фильтруем только изображения
    const images = files
      .filter(file => /\.(png|jpg|jpeg|webp|gif)$/i.test(file))
      .map(file => ({
        name: file,
        url: `/uploads/${file}`,
      }))
      .sort((a, b) => b.name.localeCompare(a.name)); // Сортируем по дате (новые первые)

    return NextResponse.json(images);
  } catch (error) {
    console.error('Error reading uploads:', error);
    return NextResponse.json({ error: 'Не удалось загрузить список изображений' }, { status: 500 });
  }
}
