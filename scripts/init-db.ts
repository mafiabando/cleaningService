import Database from 'better-sqlite3';
import { join } from 'path';

const dbPath = join(process.cwd(), 'local.db');
const db = new Database(dbPath);

// Создание таблиц
db.exec(`
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    comment TEXT,
    status TEXT DEFAULT 'new',
    created_at INTEGER DEFAULT (unixepoch())
  );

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
`);

// Вставка тестовых данных
const services = [
  // Мягкая мебель
  {
    category: 'soft-furniture',
    title: 'Химчистка дивана',
    description: 'Профессиональная глубокая чистка дивана с использованием безопасных средств',
    price: 3500,
    priceFormatted: 'от 3500 ₽',
    image: '/images/services/sofa.png',
    note: 'Стандартный 2-3 местный диван',
    active: 1
  },
  {
    category: 'soft-furniture',
    title: 'Химчистка кресла',
    description: 'Удаление загрязнений и пятен с мягкого кресла',
    price: 1500,
    priceFormatted: 'от 1500 ₽',
    image: '/images/services/chair.png',
    note: null,
    active: 1
  },
  {
    category: 'soft-furniture',
    title: 'Химчистка углового дивана',
    description: 'Чистка большого углового дивана любой конфигурации',
    price: 5000,
    priceFormatted: 'от 5000 ₽',
    image: '/images/services/corner-sofa.png',
    note: null,
    active: 1
  },
  {
    category: 'soft-furniture',
    title: 'Химчистка матраса',
    description: 'Удаление пятен, пылевых клещей и аллергенов с матраса',
    price: 2500,
    priceFormatted: 'от 2500 ₽',
    image: '/images/services/mattress.png',
    note: 'Двуспальный матрас',
    active: 1
  },
  // Ковры
  {
    category: 'carpets',
    title: 'Химчистка ковра',
    description: 'Глубокая чистка ковра с восстановлением цвета',
    price: 200,
    priceFormatted: 'от 200 ₽/м²',
    image: '/images/services/carpet.png',
    note: 'Цена за м²',
    active: 1
  },
  {
    category: 'carpets',
    title: 'Химчистка паласа',
    description: 'Удаление загрязнений с паласа любого размера',
    price: 180,
    priceFormatted: 'от 180 ₽/м²',
    image: '/images/services/rug.png',
    note: null,
    active: 1
  },
  {
    category: 'carpets',
    title: 'Химчистка ковролина',
    description: 'Профессиональная чистка коврового покрытия',
    price: 150,
    priceFormatted: 'от 150 ₽/м²',
    image: '/images/services/carpet-floor.png',
    note: null,
    active: 1
  },
  {
    category: 'carpets',
    title: 'Чистка натуральных ковров',
    description: 'Деликатная чистка шёлковых и шерстяных ковров',
    price: 300,
    priceFormatted: 'от 300 ₽/м²',
    image: '/images/services/silk-carpet.png',
    note: null,
    active: 1
  },
  // Салоны авто
  {
    category: 'car-interior',
    title: 'Химчистка салона легкового авто',
    description: 'Полная химчистка салона легкового автомобиля',
    price: 4500,
    priceFormatted: 'от 4500 ₽',
    image: '/images/services/car.png',
    note: null,
    active: 1
  },
  {
    category: 'car-interior',
    title: 'Чистка сидений',
    description: 'Химчистка передних и задних сидений автомобиля',
    price: 2500,
    priceFormatted: 'от 2500 ₽',
    image: '/images/services/car-seats.png',
    note: null,
    active: 1
  },
  {
    category: 'car-interior',
    title: 'Химчистка потолка',
    description: 'Удаление загрязнений с потолка салона',
    price: 1500,
    priceFormatted: 'от 1500 ₽',
    image: '/images/services/car-ceiling.png',
    note: null,
    active: 1
  },
  {
    category: 'car-interior',
    title: 'Химчистка багажника',
    description: 'Чистка обшивки и коврового покрытия багажника',
    price: 1000,
    priceFormatted: 'от 1000 ₽',
    image: '/images/services/car-trunk.png',
    note: null,
    active: 1
  },
  // Прочее
  {
    category: 'other',
    title: 'Химчистка штор',
    description: 'Чистка штор и портьер из любых материалов',
    price: 250,
    priceFormatted: 'от 250 ₽/м²',
    image: '/images/services/curtains.png',
    note: null,
    active: 1
  },
  {
    category: 'other',
    title: 'Удаление запахов',
    description: 'Устранение неприятных запахов (табак, животные, плесень)',
    price: 1500,
    priceFormatted: 'от 1500 ₽',
    image: '/images/services/odor.png',
    note: null,
    active: 1
  },
  {
    category: 'other',
    title: 'Антибактериальная обработка',
    description: 'Дезинфекция и антибактериальная обработка поверхностей',
    price: 1000,
    priceFormatted: 'от 1000 ₽',
    image: '/images/services/antibacterial.png',
    note: null,
    active: 1
  },
  {
    category: 'other',
    title: 'Чистка детских колясок',
    description: 'Гипоаллергенная чистка детских колясок и автокресел',
    price: 1500,
    priceFormatted: 'от 1500 ₽',
    image: '/images/services/stroller.png',
    note: null,
    active: 1
  },
];

const insertService = db.prepare(`
  INSERT INTO services (category, title, description, price, price_formatted, image, note, active)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

services.forEach(service => {
  insertService.run(
    service.category,
    service.title,
    service.description,
    service.price,
    service.priceFormatted,
    service.image,
    service.note,
    service.active
  );
});

console.log('✅ База данных успешно инициализирована!');
console.log(`📍 Путь к БД: ${dbPath}`);
console.log(`📊 Добавлено услуг: ${services.length}`);

db.close();
