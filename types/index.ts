export type MaterialCategory = 
  | 'soft-furniture'
  | 'carpets'
  | 'car-interior'
  | 'apartment'
  | 'house'
  | 'office'
  | 'special'
  | 'other';

export interface ServiceCard {
  id: number;
  category: MaterialCategory;
  image: string;
  title: string;
  description: string;
  price: number;
  priceFormatted: string;
  note?: string | null;
  active: boolean;
  createdAt: Date | null;
  updatedAt: Date | null;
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
