import Database from 'better-sqlite3';
import { join } from 'path';

const dbPath = join(process.cwd(), 'local.db');
const db = new Database(dbPath);

try {
  // Создаем новую таблицу с правильной структурой
  db.exec(`
    CREATE TABLE IF NOT EXISTS gallery_new (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      before_image TEXT,
      after_image TEXT,
      image TEXT,
      active INTEGER DEFAULT 1,
      featured INTEGER DEFAULT 0,
      created_at INTEGER DEFAULT (unixepoch()),
      updated_at INTEGER DEFAULT (unixepoch())
    );
  `);

  // Копируем данные из старой таблицы (если есть)
  const hasOldTable = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='gallery'").get();
  
  if (hasOldTable) {
    db.exec(`
      INSERT INTO gallery_new (id, title, description, before_image, after_image, image, active, featured, created_at, updated_at)
      SELECT id, title, description, before_image, after_image, image, active, featured, created_at, updated_at
      FROM gallery;
    `);

    // Удаляем старую таблицу
    db.exec('DROP TABLE gallery;');
  }

  // Переименовываем новую таблицу
  db.exec('ALTER TABLE gallery_new RENAME TO gallery;');

  console.log('✅ Таблица gallery успешно обновлена с необязательными полями');
} catch (error) {
  console.error('❌ Ошибка при обновлении таблицы:', error);
  throw error;
} finally {
  db.close();
}
