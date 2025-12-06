# 🚀 Быстрый старт

Этот файл содержит команды для быстрого запуска проекта.

## Шаг 1: Запустите PostgreSQL через Docker

```powershell
docker-compose up -d
```

Подождите 5-10 секунд, пока база данных запустится.

## Шаг 2: Проверьте, что база данных работает

```powershell
docker ps
```

Вы должны увидеть контейнер `cleaning-service-db`.

## Шаг 3: Запустите dev сервер

```powershell
npm run dev
```

## Готово! 🎉

- **Сайт**: http://localhost:3000
- **Админка**: http://localhost:3000/admin
- **Управление услугами**: http://localhost:3000/admin/services
- **Заказы**: http://localhost:3000/admin/orders

## Тестовые данные

База данных уже содержит 16 тестовых услуг (по 4 в каждой категории).

## Остановка

```powershell
# Остановить dev сервер
Ctrl + C

# Остановить Docker контейнер
docker-compose down
```

## Troubleshooting

### Порт 5432 занят?

Если PostgreSQL уже установлен локально:
1. Остановите локальный PostgreSQL
2. Или измените порт в `docker-compose.yml` (например, на 5433:5432)

### Ошибка подключения к БД?

Подождите 10-15 секунд после `docker-compose up -d` и попробуйте снова.
