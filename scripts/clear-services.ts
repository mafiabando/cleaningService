import Database from 'better-sqlite3';
import { join } from 'path';

const dbPath = join(process.cwd(), 'local.db');
const db = new Database(dbPath);

// Удаляем все услуги
const stmt = db.prepare('DELETE FROM services');
const result = stmt.run();

console.log(`✅ Удалено ${result.changes} услуг из базы данных`);

db.close();
