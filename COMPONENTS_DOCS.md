# Техническая документация: Компоненты главной страницы

## 1. HeroSection Component

### Описание
Первый экран страницы с заголовком, подзаголовком и кнопкой вызова мастера.

### Props
```typescript
interface HeroSectionProps {
  onOrderClick: () => void;
}
```

### Структура
```tsx
<section className="hero-section">
  <div className="container">
    <div className="hero-content">
      <h1>Химчистка диванов</h1>
      <p>Удаляем пятна и выводим запахи с двойной гарантией!</p>
      <Button onClick={onOrderClick}>Вызвать мастера</Button>
    </div>
    <div className="hero-image">
      <Image src="/images/hero-sofa.jpg" alt="Диван" />
    </div>
  </div>
</section>
```

### Стили (Tailwind)
```css
.hero-section: h-screen flex items-center bg-gradient
.hero-content: max-w-xl
.hero-image: absolute right-0 w-1/2
```

---

## 2. OrderModal Component

### Описание
Модальное окно для оформления заказа на химчистку.

### Props
```typescript
interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}
```

### State
```typescript
const [formData, setFormData] = useState<OrderForm>({
  name: '',
  phone: '',
  comment: '',
  agreeToTerms: false,
});

const [errors, setErrors] = useState<Partial<OrderForm>>({});
const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
```

### Валидация
```typescript
const validateForm = (data: OrderForm): boolean => {
  const newErrors: Partial<OrderForm> = {};
  
  // Имя: минимум 2 символа
  if (data.name.trim().length < 2) {
    newErrors.name = 'Введите корректное имя';
  }
  
  // Телефон: формат +7 (000) 000-00-00
  const phoneRegex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
  if (!phoneRegex.test(data.phone)) {
    newErrors.phone = 'Введите корректный номер телефона';
  }
  
  // Согласие на обработку данных
  if (!data.agreeToTerms) {
    newErrors.agreeToTerms = 'Необходимо согласие на обработку данных';
  }
  
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```

### Отправка формы
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  if (!validateForm(formData)) {
    return;
  }
  
  setStatus('submitting');
  
  try {
    const response = await fetch('/api/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    
    if (!response.ok) {
      throw new Error('Failed to submit order');
    }
    
    setStatus('success');
    setTimeout(() => {
      onClose();
      setFormData({ name: '', phone: '', comment: '', agreeToTerms: false });
      setStatus('idle');
    }, 2000);
  } catch (error) {
    setStatus('error');
  }
};
```

### Структура JSX
```tsx
<Modal isOpen={isOpen} onClose={onClose}>
  <div className="modal-header">
    <h2>Вызвать мастера</h2>
    <button onClick={onClose}>×</button>
  </div>
  
  <div className="modal-body">
    <p>Отправьте ваш телефон и мы свяжемся с вами для уточнения деталей заказа!</p>
    
    <form onSubmit={handleSubmit}>
      <Input
        label="Ваше имя"
        value={formData.name}
        onChange={(value) => setFormData({ ...formData, name: value })}
        error={errors.name}
      />
      
      <Input
        label="Телефон"
        type="tel"
        mask="+7 (000) 000-00-00"
        value={formData.phone}
        onChange={(value) => setFormData({ ...formData, phone: value })}
        error={errors.phone}
      />
      
      <Textarea
        label="Комментарий к заказу"
        value={formData.comment}
        onChange={(value) => setFormData({ ...formData, comment: value })}
      />
      
      <Checkbox
        checked={formData.agreeToTerms}
        onChange={(checked) => setFormData({ ...formData, agreeToTerms: checked })}
        error={errors.agreeToTerms}
      >
        Даю <a href="/privacy">согласие на обработку своих персональных данных</a>
      </Checkbox>
      
      <Button 
        type="submit" 
        disabled={status === 'submitting'}
        className="btn-primary w-full"
      >
        {status === 'submitting' ? 'Отправка...' : 'Отправить'}
      </Button>
    </form>
    
    {status === 'success' && (
      <div className="success-message">
        Спасибо! Мы свяжемся с вами в ближайшее время.
      </div>
    )}
    
    {status === 'error' && (
      <div className="error-message">
        Произошла ошибка. Попробуйте позже или позвоните нам.
      </div>
    )}
  </div>
</Modal>
```

---

## 3. AdvantagesSection Component

### Описание
Секция с 4 карточками преимуществ компании.

### Data
```typescript
const advantages: Advantage[] = [
  {
    id: '1',
    icon: '/images/icons/thumb-up.svg',
    title: 'Удобно',
    description: 'Проводим химчистку прямо у вас дома или в офисе. Уже через один час ваш диван будет абсолютно чистым.',
  },
  {
    id: '2',
    icon: '/images/icons/leaf.svg',
    title: 'Безопасно',
    description: 'Используем безопасные для человека и домашних животных моющие средства и пятновыводители.',
  },
  {
    id: '3',
    icon: '/images/icons/droplet.svg',
    title: 'Эффективно',
    description: 'Применяемый метод химчистки в 99% случаев позволит удалить любые пятна на обивке мебели.',
  },
  {
    id: '4',
    icon: '/images/icons/badge.svg',
    title: 'Двойная гарантия',
    description: 'Уверенно гарантируем 100% чистоту и сохранность текстильной и кожаной обивки мягкой мебели.',
  },
];
```

### Структура
```tsx
<section className="advantages-section">
  <div className="container">
    <h2>Double Clean — выездная химчистка мягкой мебели</h2>
    <div className="advantages-grid">
      {advantages.map((advantage) => (
        <div key={advantage.id} className="advantage-card">
          <div className="icon-circle">
            <Image src={advantage.icon} alt={advantage.title} width={48} height={48} />
          </div>
          <h3>{advantage.title}</h3>
          <p>{advantage.description}</p>
        </div>
      ))}
    </div>
  </div>
</section>
```

### Стили
```css
.advantages-grid: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8
.advantage-card: text-center
.icon-circle: w-20 h-20 rounded-full bg-cyan-500 flex items-center justify-center mx-auto
```

---

## 4. MaterialSelector Component

### Описание
Секция с табами для выбора материала обивки и сеткой карточек услуг.

### Props
```typescript
interface MaterialSelectorProps {
  services: ServiceCard[];
}
```

### State
```typescript
const [activeTab, setActiveTab] = useState<MaterialCategory>('synthetic-no-pile');
```

### Фильтрация
```typescript
const filteredServices = useMemo(() => {
  return services.filter(service => service.category === activeTab);
}, [services, activeTab]);
```

### Tabs Data
```typescript
const tabs = [
  { id: 'synthetic-no-pile', label: 'Синтетика без ворса' },
  { id: 'synthetic-pile', label: 'Синтетика с ворсом' },
  { id: 'natural-mixed', label: 'Натуральный / Смесовой' },
  { id: 'leather', label: 'Кожа и кожзам' },
];
```

### Структура
```tsx
<section className="material-selector">
  <div className="container">
    <h2>Выберите материал обивки вашей мебели!</h2>
    
    <Tabs
      tabs={tabs}
      activeTab={activeTab}
      onChange={setActiveTab}
    />
    
    <div className="tab-description">
      {activeTab === 'synthetic-no-pile' && (
        <p>Искусственная рогожка и гладкие синтетические ткани без ворса.</p>
      )}
      {activeTab === 'synthetic-pile' && (
        <p>Синтетика с ворсом (флок, велюр, замша, антивандальная ткань) и негладкие синтетические ткани.</p>
      )}
      {activeTab === 'natural-mixed' && (
        <p>Натуральные (шелк, вискоза, хлопок, шенилл, жаккард, велюр натуральный) и смесовые ткани.</p>
      )}
      {activeTab === 'leather' && (
        <p>Натуральная или искусственная кожа.</p>
      )}
    </div>
    
    <div className="services-grid">
      {filteredServices.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  </div>
</section>
```

---

## 5. ServiceCard Component

### Описание
Карточка услуги с изображением, ценой и кнопкой информации.

### Props
```typescript
interface ServiceCardProps {
  service: ServiceCard;
}
```

### State
```typescript
const [showTooltip, setShowTooltip] = useState(false);
```

### Структура
```tsx
<div className="service-card">
  <div className="card-image">
    <Image 
      src={service.image} 
      alt={service.title}
      width={300}
      height={200}
      className="object-contain"
    />
  </div>
  
  <div className="card-content">
    <h3 className="card-title">{service.title}</h3>
    <p className="card-description">{service.description}</p>
    <p className="card-price">{service.price}</p>
    
    <div 
      className="card-button-wrapper"
      onMouseEnter={() => service.note && setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <button className="btn-info">полная информация</button>
      
      {service.note && showTooltip && (
        <Tooltip content={service.note} />
      )}
    </div>
  </div>
</div>
```

### Стили
```css
.service-card: border rounded-lg p-6 hover:shadow-lg transition
.card-image: bg-blue-100 rounded-lg mb-4 flex items-center justify-center h-48
.card-title: text-lg font-semibold text-blue-900
.card-description: text-sm text-cyan-600
.card-price: text-2xl font-bold my-4
.btn-info: border border-cyan-500 text-cyan-500 rounded-full px-6 py-2
```

---

## 6. Tabs Component (UI)

### Описание
Универсальный компонент табов.

### Props
```typescript
interface Tab {
  id: string;
  label: string;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (tabId: string) => void;
}
```

### Структура
```tsx
<div className="tabs">
  <div className="tabs-list">
    {tabs.map((tab) => (
      <button
        key={tab.id}
        className={cn(
          'tab-button',
          activeTab === tab.id && 'tab-button-active'
        )}
        onClick={() => onChange(tab.id)}
      >
        {tab.label}
      </button>
    ))}
  </div>
</div>
```

### Стили
```css
.tabs-list: flex gap-4 border-b
.tab-button: px-6 py-3 font-medium text-gray-600 hover:text-gray-900
.tab-button-active: text-cyan-500 border-b-2 border-cyan-500
```

---

## 7. Tooltip Component (UI)

### Описание
Всплывающ��я подсказка при наведении.

### Props
```typescript
interface TooltipProps {
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
}
```

### Структура
```tsx
<div className="tooltip" data-position={position}>
  <div className="tooltip-content">
    {content}
  </div>
  <div className="tooltip-arrow" />
</div>
```

### Стили
```css
.tooltip: absolute z-50
.tooltip-content: bg-gray-800 text-white px-4 py-2 rounded text-sm max-w-xs
.tooltip-arrow: absolute w-2 h-2 bg-gray-800 rotate-45

/* Позиционирование в зависимости от position prop */
```

---

## 8. CleaningProcessSection Component

### Описание
Секция с описанием процесса чистки, видео и фотографиями.

### Структура
```tsx
<section className="cleaning-process">
  <div className="container">
    <h2>Как мы чистим диваны?</h2>
    
    <p className="section-description">
      Химчистка мягкой мебели в Double Clean проводится методом <strong>аквачистки</strong>. 
      Чтобы больше узнать о технологии, посмотрите видеоролики о том, как мы чистим диваны 
      и удаляем пятна с обивки мягкой мебели.
    </p>
    
    <div className="videos-grid">
      <VideoPlayer src="/videos/cleaning-demo-1.mp4" poster="/images/video-poster-1.jpg" />
      <VideoPlayer src="/videos/cleaning-demo-2.mp4" poster="/images/video-poster-2.jpg" />
    </div>
    
    <p className="process-description">
      В отличие от других компаний мы не просто удаляем пятна с обивки, а проводим 
      <strong> комплексную химчистку</strong> дивана. Мы убираем пыль и мелкий сор из щелей между 
      подушками, спинкой и подлокотниками, очищаем и протираем бельевые ящики. 
      Результат нашей работы — не только видимая чистота, а действительно чистый 
      снаружи и внутри диван!
    </p>
    
    <div className="photos-grid">
      <Image src="/images/cleaning-process-1.jpg" alt="Процесс чистки 1" width={400} height={300} />
      <Image src="/images/cleaning-process-2.jpg" alt="Процесс чистки 2" width={400} height={300} />
      <Image src="/images/cleaning-process-3.jpg" alt="Процесс чистки 3" width={400} height={300} />
    </div>
  </div>
</section>
```

---

## 9. VideoPlayer Component

### Props
```typescript
interface VideoPlayerProps {
  src: string;
  poster: string;
}
```

### State
```typescript
const [isPlaying, setIsPlaying] = useState(false);
```

### Структура
```tsx
<div className="video-player">
  {!isPlaying ? (
    <div className="video-poster" onClick={() => setIsPlaying(true)}>
      <Image src={poster} alt="Video preview" fill className="object-cover" />
      <button className="play-button">
        <PlayIcon />
      </button>
    </div>
  ) : (
    <video 
      src={src} 
      controls 
      autoPlay
      className="video-element"
    />
  )}
</div>
```

---

## 10. PricingSection Component

### Структура
```tsx
<section className="pricing-section">
  <div className="container">
    <h2>Цены на химчистку диванов и мягкой мебели</h2>
    
    <div className="pricing-info">
      <p>
        Наши цены не зависят от степени загрязненности обивки мебели. 
        Выезд мастера по Москве и городах ближнего Подмосковья до 10 км от МКАД — бесплатный. 
        Вы платите только за его работу!
      </p>
      
      <p>
        Обратите внимание — стоимость химчистки всего дивана складывается из базовой стоимости, 
        стоимости чистки его спального места и съемных подушек.
      </p>
      
      <p className="min-order">
        Минимальная сумма заказа — 3000 рублей.
      </p>
    </div>
  </div>
</section>
```

---

## Утилиты и вспомогательные функции

### Форматирование телефона
```typescript
export const formatPhone = (value: string): string => {
  const cleaned = value.replace(/\D/g, '');
  
  if (cleaned.length === 0) return '';
  if (cleaned.length <= 1) return `+${cleaned}`;
  if (cleaned.length <= 4) return `+${cleaned.slice(0, 1)} (${cleaned.slice(1)}`;
  if (cleaned.length <= 7) return `+${cleaned.slice(0, 1)} (${cleaned.slice(1, 4)}) ${cleaned.slice(4)}`;
  if (cleaned.length <= 9) return `+${cleaned.slice(0, 1)} (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
  
  return `+${cleaned.slice(0, 1)} (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7, 9)}-${cleaned.slice(9, 11)}`;
};
```

### Классные имена (cn utility)
```typescript
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

---

## Данные услуг (services.ts)

```typescript
export const servicesData: ServiceCard[] = [
  // Синтетика без ворса
  {
    id: 's1',
    category: 'synthetic-no-pile',
    image: '/images/sofa-icons/sofa-small.svg',
    title: 'Диван прямой',
    description: 'ширина с подлокотниками до 140 см',
    price: '1000 рублей',
    priceValue: 1000,
  },
  {
    id: 's2',
    category: 'synthetic-no-pile',
    image: '/images/sofa-icons/sofa-medium.svg',
    title: 'Диван прямой',
    description: 'ширина с подлокотниками от 141 до 200 см',
    price: '1500 рублей',
    priceValue: 1500,
  },
  {
    id: 's3',
    category: 'synthetic-no-pile',
    image: '/images/sofa-icons/sofa-large.svg',
    title: 'Диван прямой',
    description: 'ширина с подлокотниками от 201 до 260 см',
    price: '2000 рублей',
    priceValue: 2000,
  },
  {
    id: 's4',
    category: 'synthetic-no-pile',
    image: '/images/sofa-icons/sofa-xlarge.svg',
    title: 'Диван прямой',
    description: 'ширина с подлокотниками от 261 до 320 см',
    price: '2500 рублей',
    priceValue: 2500,
  },
  
  // Синтетика с ворсом
  {
    id: 'p1',
    category: 'synthetic-pile',
    image: '/images/sofa-icons/sofa-small.svg',
    title: 'Диван прямой',
    description: 'ширина с подлокотниками до 140 см',
    price: '1500 рублей',
    priceValue: 1500,
  },
  // ... остальные карточки
  
  // Натуральный / Смесовой
  {
    id: 'n1',
    category: 'natural-mixed',
    image: '/images/sofa-icons/sofa-small.svg',
    title: 'Диван прямой',
    description: 'ширина с подлокотниками до 140 см',
    price: '2000 рублей',
    priceValue: 2000,
  },
  // ... остальные карточки
  
  // Кожа и кожзам
  {
    id: 'l1',
    category: 'leather',
    image: '/images/sofa-icons/sofa-small.svg',
    title: 'Диван кожаный прямой',
    description: 'ширина с подлокотниками до 140 см',
    price: '3000 рублей',
    priceValue: 3000,
    note: 'Среднее время работ: 1 час. Время высыхания: 6 – 8 часов. Наличие каретной стяжки: +50%. Нейтрализация запахов: от 500 рублей',
  },
  // ... остальные карточки с note для последней
];
```
