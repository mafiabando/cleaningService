import Database from 'better-sqlite3';
import { join } from 'path';

const dbPath = join(process.cwd(), 'local.db');
const db = new Database(dbPath);

// Создаем таблицы
db.exec(`
  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    price INTEGER NOT NULL,
    price_formatted TEXT NOT NULL,
    image TEXT,
    note TEXT,
    active INTEGER DEFAULT 1,
    created_at INTEGER DEFAULT (unixepoch()),
    updated_at INTEGER DEFAULT (unixepoch())
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    comment TEXT,
    status TEXT DEFAULT 'new',
    created_at INTEGER DEFAULT (unixepoch())
  );
`);

// Тестовые услуги
const services = [
  // Уборка квартир
  { category: 'apartment', title: 'Уборка 1-комнатной квартиры', description: 'Полная уборка однокомнатной квартиры', price: 2500, priceFormatted: 'от 2 500 ₽', image: '/images/apartment-1.jpg', note: 'Время: 2-3 часа' },
  { category: 'apartment', title: 'Уборка 2-комнатной квартиры', description: 'Полная уборка двухкомнатной квартиры', price: 3500, priceFormatted: 'от 3 500 ₽', image: '/images/apartment-2.jpg', note: 'Время: 3-4 часа' },
  { category: 'apartment', title: 'Уборка 3-комнатной квартиры', description: 'Полная уборка трёхкомнатной квартиры', price: 4500, priceFormatted: 'от 4 500 ₽', image: '/images/apartment-3.jpg', note: 'Время: 4-5 часов' },
  { category: 'apartment', title: 'Генеральная уборка квартиры', description: 'Глубокая уборка всей квартиры', price: 6000, priceFormatted: 'от 6 000 ₽', image: '/images/apartment-general.jpg', note: 'Время: 5-7 часов' },

  // Уборка домов
  { category: 'house', title: 'Уборка дома до 100 м²', description: 'Полная уборка небольшого дома', price: 5000, priceFormatted: 'от 5 000 ₽', image: '/images/house-small.jpg', note: 'Время: 4-5 часов' },
  { category: 'house', title: 'Уборка дома 100-200 м²', description: 'Полная уборка среднего дома', price: 8000, priceFormatted: 'от 8 000 ₽', image: '/images/house-medium.jpg', note: 'Время: 6-8 часов' },
  { category: 'house', title: 'Уборка дома от 200 м²', description: 'Полная уборка большого дома', price: 12000, priceFormatted: 'от 12 000 ₽', image: '/images/house-large.jpg', note: 'Время: 8+ часов' },
  { category: 'house', title: 'Генеральная уборка дома', description: 'Глубокая уборка всего дома', price: 15000, priceFormatted: 'от 15 000 ₽', image: '/images/house-general.jpg', note: 'Время: 10+ часов' },

  // Офисы
  { category: 'office', title: 'Уборка небольшого офиса', description: 'Уборка офиса до 50 м²', price: 3000, priceFormatted: 'от 3 000 ₽', image: '/images/office-small.jpg', note: 'Ежедневная уборка' },
  { category: 'office', title: 'Уборка среднего офиса', description: 'Уборка офиса 50-100 м²', price: 5000, priceFormatted: 'от 5 000 ₽', image: '/images/office-medium.jpg', note: 'Ежедневная уборка' },
  { category: 'office', title: 'Уборка большого офиса', description: 'Уборка офиса от 100 м²', price: 8000, priceFormatted: 'от 8 000 ₽', image: '/images/office-large.jpg', note: 'Ежедневная уборка' },
  { category: 'office', title: 'Генеральная уборка офиса', description: 'Глубокая уборка офисных помещений', price: 10000, priceFormatted: 'от 10 000 ₽', image: '/images/office-general.jpg', note: 'По договорённости' },

  // Спецуслуги
  { category: 'special', title: 'Химчистка мебели', description: 'Профессиональная химчистка мягкой мебели', price: 1500, priceFormatted: 'от 1 500 ₽', image: '/images/furniture-cleaning.jpg', note: 'За одно место' },
  { category: 'special', title: 'Мойка окон', description: 'Мойка окон с двух сторон', price: 500, priceFormatted: 'от 500 ₽', image: '/images/window-cleaning.jpg', note: 'За одно окно' },
  { category: 'special', title: 'Уборка после ремонта', description: 'Комплексная уборка после строительных работ', price: 8000, priceFormatted: 'от 8 000 ₽', image: '/images/after-repair.jpg', note: 'Цена за квартиру' },
  { category: 'special', title: 'Дезинфекция помещений', description: 'Профессиональная дезинфекция', price: 3000, priceFormatted: 'от 3 000 ₽', image: '/images/disinfection.jpg', note: 'За помещение' },
];

const stmt = db.prepare(`
  INSERT INTO services (category, title, description, price, price_formatted, image, note)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);

for (const service of services) {
  stmt.run(
    service.category,
    service.title,
    service.description,
    service.price,
    service.priceFormatted,
    service.image,
    service.note
  );
}

console.log('✅ База данных SQLite инициализирована!');
console.log(`📊 Создано ${services.length} тестовых услуг`);

db.close();
