import Database from 'better-sqlite3';
import { join } from 'path';

const dbPath = join(process.cwd(), 'local.db');
const db = new Database(dbPath);

// Добавляем новую колонку image для одиночных фото
db.exec(`
  ALTER TABLE gallery ADD COLUMN image TEXT;
`);

console.log('✅ Колонка image добавлена в таблицу gallery');

db.close();
