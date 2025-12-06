# План проекта: Химчистка на дому (Double Clean)

## Обзор проекта

Веб-приложение для службы химчистки мягкой мебели на дому, вдохновленное сайтом www.double-clean.ru

### Технический стек
- **Framework**: Next.js 16.0.3
- **React**: 19.2.0
- **Styling**: Tailwind CSS 4.x
- **TypeScript**: 5.x
- **База данных**: PostgreSQL (через Drizzle ORM)

---

## Структура главной страницы

### 1. Hero Section (Первый экран)
- **Заголовок**: "Химчистка диванов"
- **Подзаголовок**: "Удаляем пятна и выводим запахи с двойной гарантией!"
- **CTA кнопка**: "Вызвать мастера" (открывает модальное окно)
- **Фоновое изображение**: Диван с подушками в светлых тонах

### 2. Модальное окно заказа
**Поля формы:**
- Имя клиента (текстовое поле)
- Телефон (с маской +7 (000) 000-00-00)
- Комментарий к заказу (textarea)
- Чекбокс согласия на обработку персональных данных
- Кнопка "Отправить" (оранжевая)

**Состояния:**
- Открыто/Закрыто
- Валидация полей
- Состояние отправки
- Успешная отправка / Ошибка

### 3. Блок преимуществ
**4 карточки с иконками:**
1. **Удобно** - "Проводим химчистку прямо у вас дома или в офисе"
2. **Безопасно** - "Используем безопасные для человека и домашних животных моющие средства"
3. **Эффективно** - "Применяемый метод химчистки в 99% случаев позволит удалить любые пятна"
4. **Двойная гарантия** - "Уверенно гарантируем 100% чистоту и сохранность"

### 4. Блок "Как мы чистим диваны?"
- Заголовок секции
- Описательный текст про метод аквачистки
- 2 видео-превью с кнопками воспроизведения
- 3 фотографии процесса чистки (до/после)

### 5. Блок цен
**Заголовок**: "Цены на химчистку диванов и мягкой мебели"

**Подзаголовок**: Информация о ценообразовании:
- Цены не зависят от степени загрязненности
- Выезд мастера до 10 км от МКАД бесплатный
- Оплата только за работу
- Стоимость складывается из: базовая стоимость + стоимость чистки спального места + съемные подушки
- Минимальная сумма заказа: 3000 рублей

### 6. Блок "Выберите материал обивки вашей мебели!"

**Табы (4 категории):**
1. Синтетика без ворса
2. Синтетика с ворсом
3. Натуральный / Смесовой
4. Кожа и кожзам

**Структура карточки товара:**

```typescript
interface ServiceCard {
  id: string;
  category: 'synthetic-no-pile' | 'synthetic-pile' | 'natural-mixed' | 'leather';
  image: string; // PNG формат
  title: string;
  description: string;
  price: string;
  priceValue: number; // для сортировки
  note?: string; // Примечание при наведении
}
```

**Примеры карточек:**

#### Синтетика без ворса
```
- Диван прямой (до 140 см) - 1000 рублей
- Диван прямой (141-200 см) - 1500 рублей
- Диван прямой (201-260 см) - 2000 рублей
- Диван прямой (261-320 см) - 2500 рублей
```

#### Синтетика с ворсом
```
- Диван прямой (до 140 см) - 1500 рублей
- Диван прямой (141-200 см) - 2250 рублей
- Диван прямой (201-260 см) - 3000 рублей
- Диван прямой (261-320 см) - 3750 рублей
```

#### Натуральный / Смесовой
```
- Диван прямой (до 140 см) - 2000 рублей
- Диван прямой (141-200 см) - 3000 рублей
- Диван прямой (201-260 см) - 4000 рублей
- Диван прямой (261-320 см) - 5000 рублей
```

#### Кожа и кожзам
```
- Диван кожаный прямой (до 140 см) - 3000 рублей
- Диван кожаный прямой (141-200 см) - 4500 рублей
- Диван кожаный прямой (201-260 см) - 6000 рублей
- Диван кожаный прямой (261-320 см) - 7500 рублей
```

**Функционал карточки:**
- Изображение PNG дивана (разные размеры)
- Заголовок товара
- Описание (ширина с подлокотниками)
- Цена (крупным шрифтом)
- Кнопка "полная информация"
- Tooltip с примечанием при наведении на последнюю карточку

**Источник данных:**
- Карточки загружаются из базы данных PostgreSQL
- Админ-панель для создания/редактирования карточек
- Изображения загружаются на сервер (формат PNG)

---

## Структура файлов проекта

```
new-project/
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.mjs
├── .env.local
├── .gitignore
│
├── public/
│   ├── images/
│   │   ├── hero.jpg
│   │   ├── 1.webp (преимущество 1)
│   │   ├── 2.webp (преимущество 2)
│   │   ├── 3.webp (преимущество 3)
│   │   ├── 4.webp (преимущество 4)
│   │   └── services/
│   │       └── *.png (карточки услуг)
│   ├── uploads/
│   │   └── (загруженные изображения)
│   └── videos/
│       ├── cleaning-demo-1.mp4
│       └── cleaning-demo-2.mp4
│
└── src/
    ├── app/
    │   ├── layout.tsx
    │   ├── page.tsx
    │   ├── globals.css
    │   ├── admin/
    │   │   ├── page.tsx
    │   │   └── services/
    │   │       ├── page.tsx
    │   │       ├── new/
    │   │       │   └── page.tsx
    │   │       └── [id]/
    │   │           └── edit/
    │   │               └── page.tsx
    │   └── api/
    │       ├── order/
    │       │   └── route.ts
    │       ├── services/
    │       │   ├── route.ts (GET, POST)
    │       │   └── [id]/
    │       │       └── route.ts (GET, PUT, DELETE)
    │       └── upload/
    │           └── route.ts
    │
    ├── components/
    │   ├── Header.tsx
    │   ├── Footer.tsx
    │   ├── HeroSection.tsx
    │   ├── OrderModal.tsx
    │   ├── AdvantagesSection.tsx
    │   ├── CleaningProcessSection.tsx
    │   ├── PricingSection.tsx
    │   ├── MaterialSelector.tsx
    │   ├── ServiceCard.tsx
    │   ├── VideoPlayer.tsx
    │   └── ui/
    │       ├── Button.tsx
    │       ├── Input.tsx
    │       ├── Textarea.tsx
    │       ├── Checkbox.tsx
    │       ├── Modal.tsx
    │       ├── Tabs.tsx
    │       └── Tooltip.tsx
    │
    ├── lib/
    │   ├── db/
    │   │   ├── schema.ts
    │   │   └── index.ts
    │   ├── validation.ts
    │   └── utils.ts
    │
    ├── types/
    │   └── index.ts
    │
    └── data/
        └── advantages.ts
```

---

## Типы данных

```typescript
// types/index.ts

export type MaterialCategory = 
  | 'synthetic-no-pile' 
  | 'synthetic-pile' 
  | 'natural-mixed' 
  | 'leather';

export interface ServiceCard {
  id: string;
  category: MaterialCategory;
  image: string;
  title: string;
  description: string;
  price: string;
  priceValue: number; // для сортировки
  note?: string;
}

export interface OrderForm {
  name: string;
  phone: string;
  comment?: string;
  agreeToTerms: boolean;
}

export interface Advantage {
  id: string;
  icon: string;
  title: string;
  description: string;
}
```

---

## Компоненты

### OrderModal Component

```typescript
interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Состояния:
// - idle
// - submitting
// - success
// - error

// Валидация:
// - Имя: минимум 2 символа
// - Телефон: корректный формат +7 (000) 000-00-00
// - Согласие: обязательно
```

### ServiceCard Component

```typescript
interface ServiceCardProps {
  service: ServiceCard;
  showTooltip?: boolean;
}

// Функции:
// - Отображение изображения/иконки
// - Отображение цены
// - Кнопка "полная информация"
// - Tooltip при наведении (если есть note)
```

### MaterialSelector Component

```typescript
interface MaterialSelectorProps {
  services: ServiceCard[];
}

// Функции:
// - Табы для переключения категорий
// - Фильтрация карточек по категории
// - Сетка карточек (grid 4 колонки)
// - Адаптивность
```

---

## База данных (Drizzle Schema)

```typescript
// lib/db/schema.ts

export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  phone: varchar('phone', { length: 20 }).notNull(),
  comment: text('comment'),
  status: varchar('status', { length: 50 }).default('new'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const services = pgTable('services', {
  id: serial('id').primaryKey(),
  category: varchar('category', { length: 50 }).notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),
  price: integer('price').notNull(),
  image: varchar('image', { length: 500 }),
  note: text('note'),
  active: boolean('active').default(true),
});
```

---

## API Routes

### POST /api/order

**Request:**
```json
{
  "name": "Иван Иванов",
  "phone": "+7 (999) 123-45-67",
  "comment": "Нужна чистка дивана",
  "agreeToTerms": true
}
```

**Response Success (200):**
```json
{
  "success": true,
  "orderId": 123,
  "message": "Заказ успешно создан"
}
```

**Response Error (400):**
```json
{
  "success": false,
  "error": "Validation error",
  "details": {
    "phone": "Некорректный формат телефона"
  }
}
```

---

## Дизайн система

### Цвета

```css
/* Основные цвета */
--primary-cyan: #00C9CC (кнопки, акценты)
--primary-orange: #FF6633 (CTA кнопки)
--dark-blue: #1E3A5F (заголовки)
--text-primary: #000000
--text-secondary: #666666
--background: #FFFFFF
--background-light: #F5F5F5
```

### Типографика

```css
/* Заголовки */
H1: 48px, bold, dark-blue
H2: 36px, bold, dark-blue
H3: 24px, semi-bold, dark-blue

/* Текст */
Body: 16px, regular, text-primary
Description: 14px, regular, text-secondary
```

### Кнопки

```css
/* Основная кнопка */
.btn-primary {
  background: #FF6633;
  color: white;
  padding: 16px 32px;
  border-radius: 8px;
  font-weight: 600;
}

/* Вторичная кнопка */
.btn-secondary {
  background: transparent;
  border: 2px solid #00C9CC;
  color: #00C9CC;
  padding: 14px 30px;
  border-radius: 8px;
}
```

---

## Адаптивность

### Breakpoints

```typescript
const breakpoints = {
  mobile: '320px',
  tablet: '768px',
  desktop: '1024px',
  wide: '1440px',
};
```

### Grid системы

**Desktop (4 колонки):**
- ServiceCard grid: `grid-cols-4`

**Tablet (2 колонки):**
- ServiceCard grid: `grid-cols-2`

**Mobile (1 колонка):**
- ServiceCard grid: `grid-cols-1`

---

## Оптимизация

### Изображения
- Использовать `next/image` для всех изображений
- Формат WebP
- Lazy loading для изображений вне viewport
- Оптимизированные размеры (responsive images)

### Видео
- Lazy loading
- Poster image для превью
- Оптимизированные форматы (MP4, WebM)

### Производительность
- Server Components где возможно
- Client Components только для интерактивных элементов
- Кэширование данных услуг
- Минификация CSS/JS

---

## SEO

### Meta теги
```html
<title>Химчистка диванов и мягкой мебели на дому | Double Clean</title>
<meta name="description" content="Профессиональная химчистка диванов с выездом на дом. Удаляем пятна и запахи. Гарантия результата. Москва и область." />
<meta name="keywords" content="химчистка диванов, чистка мебели на дому, аквачистка" />
```

### Schema.org разметка
- LocalBusiness
- Service
- PriceSpecification

---

## План разработки

### Этап 1: Инициализация проекта (1 день)
- [ ] Создать Next.js проект
- [ ] Настроить TypeScript
- [ ] Установить и настроить Tailwind CSS
- [ ] Настроить Drizzle ORM
- [ ] Создать структуру папок

### Этап 2: UI компоненты (2-3 дня)
- [ ] Button, Input, Textarea, Checkbox
- [ ] Modal компонент
- [ ] Tabs компонент
- [ ] Tooltip компонент
- [ ] Header и Footer

### Этап 3: Главная страница (3-4 дня)
- [ ] HeroSection с модальным окном
- [ ] AdvantagesSection (4 карточки)
- [ ] CleaningProcessSection (видео + фото)
- [ ] PricingSection (информация о ценах)
- [ ] MaterialSelector (табы + карточки)
- [ ] ServiceCard с tooltip

### Этап 4: Backend и интеграция (2 дня)
- [ ] Создать схему БД
- [ ] API route для заказов
- [ ] Валидация данных
- [ ] Интеграция формы с API

### Этап 5: Тестирование и оптимизация (2 дня)
- [ ] Тестирование на разных устройствах
- [ ] Оптимизация изображений
- [ ] Проверка производительности
- [ ] SEO оптимизация

### Этап 6: Деплой (1 день)
- [ ] Настройка production окружения
- [ ] Деплой на хостинг
- [ ] Настройка домена
- [ ] Финальное тестирование

**Общее время: 11-13 дней**

---

## Дополнительные фичи (опционально)

1. **Калькулятор стоимости**
   - Выбор типа мебели
   - Выбор материала
   - Дополнительные услуги
   - Расчет итоговой стоимости

2. **Галерея работ**
   - Фото до/после
   - Фильтры по типу мебели
   - Lightbox для просмотра

3. **Отзывы клиентов**
   - Карточки отзывов
   - Рейтинг
   - Фото клиентов (опционально)

4. **Онлайн-запись**
   - Календарь доступных дат
   - Выбор времени
   - Интеграция с системой бронирования

5. **Личный кабинет**
   - История заказов
   - Статус текущих заказов
   - Повторный заказ

---

## Контрольный список запуска

- [ ] Все компоненты протестированы
- [ ] Форма заказа работает корректно
- [ ] Модальное окно открывается/закрывается
- [ ] Табы переключаются
- [ ] Tooltip работает при наведении
- [ ] Адаптивность на всех устройствах
- [ ] Изображения оптимизированы
- [ ] SEO meta теги заполнены
- [ ] Аналитика подключена (Google Analytics)
- [ ] Favicon добавлен
- [ ] Robots.txt настроен
- [ ] Sitemap.xml создан

---

## Контакты и поддержка

- Телефон: +7 (495) 532-32-19
- Режим работы: ежедневно 09:00-21:00
- Кнопка "Написать нам, мы онлайн!" (chat widget)
- Кнопка "Заказать химчистку" (fixed button)
