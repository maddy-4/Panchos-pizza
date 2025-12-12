export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Clásicas' | 'Especiales' | 'Combos' | 'Bebidas';
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
}