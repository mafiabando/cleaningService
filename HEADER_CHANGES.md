# ✅ Выполнено

## 1. Фиксированный Header
- ✅ Создан компонент `Header.tsx`
- ✅ Зафиксирован сверху (fixed position)
- ✅ Меню: Цены, Фото, Отзывы, Блог, Контакты
- ✅ Логотип: `/public/logo.jpg`
- ✅ Телефон: +7 (999) 133-84-86
- ✅ Адаптивное меню для мобильных

## 2. Цветовая схема в root
- ✅ Все цвета вынесены в CSS переменные (`app/globals.css`)
- ✅ Обновлены все компоненты для использования переменных
- ✅ Создана документация `COLOR_SCHEME.md`

### Основные переменные:
```css
--color-primary: #FF6B35           /* Оранжевый акцент */
--color-primary-dark: #E55A28      /* Темнее для hover */
--color-text: #1E3A5F              /* Заголовки */
--color-text-secondary: #4A5568    /* Основной текст */
--color-background-gray: #F7FAFC   /* Фон секций */
```

## Изменённые файлы:
1. `components/Header.tsx` - новый компонент
2. `app/layout.tsx` - добавлен Header
3. `app/globals.css` - цветовые переменные
4. `components/ui/Button.tsx` - CSS переменные
5. `components/ui/Tabs.tsx` - CSS переменные
6. `components/HeroSection.tsx` - CSS переменные
7. `components/MaterialSelector.tsx` - CSS переменные
8. `components/AdvantagesSection.tsx` - CSS переменные
9. `components/ServiceCard.tsx` - CSS переменные
10. `COLOR_SCHEME.md` - документация

## Как изменить цвета:
Отредактируйте переменные в `app/globals.css` (строки 3-30).
Все изменения применятся автоматически ко всему сайту.
