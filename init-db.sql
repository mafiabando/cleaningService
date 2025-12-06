-- Создание базы данных
CREATE DATABASE cleaning_service;

-- Подключение к базе данных
\c cleaning_service;

-- Создание таблицы заказов
CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    comment TEXT,
    status VARCHAR(50) DEFAULT 'new',
    created_at TIMESTAMP DEFAULT NOW()
);

-- Создание таблицы услуг
CREATE TABLE IF NOT EXISTS services (
    id SERIAL PRIMARY KEY,
    category VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    price INTEGER NOT NULL,
    price_formatted VARCHAR(100) NOT NULL,
    image VARCHAR(500),
    note TEXT,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Вставка тестовых данных для услуг
INSERT INTO services (category, title, description, price, price_formatted, image, note, active) VALUES
-- Синтетика без ворса
('synthetic-no-pile', 'Диван прямой', 'ширина с подлокотниками до 140 см', 1000, '1000 рублей', '/images/services/sofa-small.png', NULL, TRUE),
('synthetic-no-pile', 'Диван прямой', 'ширина с подлокотниками от 141 до 200 см', 1500, '1500 рублей', '/images/services/sofa-medium.png', NULL, TRUE),
('synthetic-no-pile', 'Диван прямой', 'ширина с подлокотниками от 201 до 260 см', 2000, '2000 рублей', '/images/services/sofa-large.png', NULL, TRUE),
('synthetic-no-pile', 'Диван прямой', 'ширина с подлокотниками от 261 до 320 см', 2500, '2500 рублей', '/images/services/sofa-xlarge.png', NULL, TRUE),

-- Синтетика с ворсом
('synthetic-pile', 'Диван прямой', 'ширина с подлокотниками до 140 см', 1500, '1500 рублей', '/images/services/sofa-small.png', NULL, TRUE),
('synthetic-pile', 'Диван прямой', 'ширина с подлокотниками от 141 до 200 см', 2250, '2250 рублей', '/images/services/sofa-medium.png', NULL, TRUE),
('synthetic-pile', 'Диван прямой', 'ширина с подлокотниками от 201 до 260 см', 3000, '3000 рублей', '/images/services/sofa-large.png', NULL, TRUE),
('synthetic-pile', 'Диван прямой', 'ширина с подлокотниками от 261 до 320 см', 3750, '3750 рублей', '/images/services/sofa-xlarge.png', NULL, TRUE),

-- Натуральный / Смесовой
('natural-mixed', 'Диван прямой', 'ширина с подлокотниками до 140 см', 2000, '2000 рублей', '/images/services/sofa-small.png', NULL, TRUE),
('natural-mixed', 'Диван прямой', 'ширина с подлокотниками от 141 до 200 см', 3000, '3000 рублей', '/images/services/sofa-medium.png', NULL, TRUE),
('natural-mixed', 'Диван прямой', 'ширина с подлокотниками от 201 до 260 см', 4000, '4000 рублей', '/images/services/sofa-large.png', NULL, TRUE),
('natural-mixed', 'Диван прямой', 'ширина с подлокотниками от 261 до 320 см', 5000, '5000 рублей', '/images/services/sofa-xlarge.png', NULL, TRUE),

-- Кожа и кожзам
('leather', 'Диван кожаный прямой', 'ширина с подлокотниками до 140 см', 3000, '3000 рублей', '/images/services/sofa-small.png', 'Среднее время работ: 1 час. Время высыхания: 6 – 8 часов. Наличие каретной стяжки: +50%. Нейтрализация запахов: от 500 рублей', TRUE),
('leather', 'Диван кожаный прямой', 'ширина с подлокотниками от 141 до 200 см', 4500, '4500 рублей', '/images/services/sofa-medium.png', 'Среднее время работ: 1 час. Время высыхания: 6 – 8 часов. Наличие каретной стяжки: +50%. Нейтрализация запахов: от 500 рублей', TRUE),
('leather', 'Диван кожаный прямой', 'ширина с подлокотниками от 201 до 260 см', 6000, '6000 рублей', '/images/services/sofa-large.png', 'Среднее время работ: 1 час. Время высыхания: 6 – 8 часов. Наличие каретной стяжки: +50%. Нейтрализация запахов: от 500 рублей', TRUE),
('leather', 'Диван кожаный прямой', 'ширина с подлокотниками от 261 до 320 см', 7500, '7500 рублей', '/images/services/sofa-xlarge.png', 'Среднее время работ: 1 час. Время высыхания: 6 – 8 часов. Наличие каретной стяжки: +50%. Нейтрализация запахов: от 500 рублей', TRUE);
