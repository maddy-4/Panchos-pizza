export interface Product {
  id_producto?: number; // Puede venir como 'id' o 'id_producto'
  id?: number;          // Fallback
  id_combo?: number;
  nombre: string;
  descripcion: string;
  precio: number;
  image: string;        // Generado por la API
  category_normalized: string; // Generado por la API
  tamaño?: string;
  personas?: string;
  is_combo?: boolean;
}

export interface Option {
  id_opcion?: number;
  id?: number;
  nombre: string;
  precio: number;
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