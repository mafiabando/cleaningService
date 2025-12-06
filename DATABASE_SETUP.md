# Инструкция по запуску базы данных

## Вариант 1: Установка PostgreSQL локально (Windows)

### 1. Установите PostgreSQL

Скачайте и установите PostgreSQL с официального сайта:
https://www.postgresql.org/download/windows/

### 2. Запустите SQL скрипт

После установки откройте **pgAdmin** или **psql** и выполните:

```bash
psql -U postgres
```

Затем выполните SQL скрипт:

```bash
\i 'C:/Users/nikki/OneDrive/Рабочий стол/dev/cleaning-service/init-db.sql'
```

### 3. Обновите .env.local

```env
DATABASE_URL="postgresql://postgres:ваш_пароль@localhost:5432/cleaning_service"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

---

## Вариант 2: Docker (рекомендуется)

### 1. Создайте docker-compose.yml

Уже создан в корне проекта.

### 2. Запустите контейнер

```bash
docker-compose up -d
```

### 3. Примените SQL скрипт

```bash
docker exec -i cleaning-service-db psql -U postgres cleaning_service < init-db.sql
```

### 4. .env.local уже настроен для Docker

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/cleaning_service"
```

---

## Вариант 3: Supabase (облако, бесплатно)

### 1. Зарегистрируйтесь на supabase.com

### 2. Создайте новый проект

### 3. Скопируйте SQL из init-db.sql

Вставьте в SQL Editor в Supabase (без первой строки CREATE DATABASE)

### 4. Получите строку подключения

Settings → Database → Connection string

### 5. Обновите .env.local

```env
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres"
```

---

## Проверка подключения

После настройки БД запустите:

```bash
npm run db:push
```

Если нет ошибок - всё работает!

---

## Запуск проекта

```bash
npm run dev
```

Откройте:
- Сайт: http://localhost:3000
- Админка: http://localhost:3000/admin
