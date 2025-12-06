import Database from 'better-sqlite3';
import { join } from 'path';

const dbPath = join(process.cwd(), 'local.db');
const db = new Database(dbPath);

// Обновляем все услуги, устанавливая image в NULL для несуществующих изображений
const stmt = db.prepare(`
  UPDATE services 
  SET image = NULL 
  WHERE image IS NOT NULL 
  AND (image LIKE '/images/%' OR image LIKE '%О-16%' OR image LIKE '%С-1%')
`);

const result = stmt.run();

console.log(`✅ Обновлено ${result.changes} услуг - очищены несуществующие изображения`);

db.close();
