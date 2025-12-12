import React, { useState } from 'react';
import { Product } from '../types';
import { Plus, Minus, ShoppingCart } from 'lucide-react';

const products: Product[] = [
  { id: 1, name: 'Pizza de Tocino Crujiente', description: 'Una pizza con tocineta crujiente en cada rebanada, cubierta con queso derretido, salsa de tomate sabrosa y un toque de pimienta negra.', price: 85, category: 'Clásicas', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop' },
  { id: 2, name: 'Pizza Española', description: 'Una pizza con tomate fresco, jamón serrano, aceitunas, pimiento, y un toque de ajo y perejil. Sabores mediterráneos.', price: 90, category: 'Clásicas', image: 'https://images.unsplash.com/photo-1593560708920-63878415c72e?w=500&auto=format&fit=crop' },
  { id: 3, name: 'Pizza Hawaiana Suprema', description: 'Piña dulce, jamón, extra queso mozzarella y salsa de la casa.', price: 80, category: 'Clásicas', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop' },
  { id: 4, name: 'Super Meat', description: 'Carne molida, pepperoni, salchicha italiana, tocino y jamón.', price: 110, category: 'Especiales', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop' },
  { id: 5, name: 'Veggie Delight', description: 'Pimientos, cebolla, champiñones, aceitunas negras y tomates frescos.', price: 85, category: 'Especiales', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop' },
  { id: 6, name: 'Combo Familiar', description: '2 Pizzas grandes + 1 Soda de 2L.', price: 180, category: 'Combos', image: 'https://images.unsplash.com/photo-1566843972142-a7fcb70de55a?w=500&auto=format&fit=crop' },
  { id: 7, name: 'Coca Cola 2L', description: 'Refresco sabor original.', price: 15, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&auto=format&fit=crop' },
];

const categories = ['Todas', 'Clásicas', 'Especiales', 'Combos', 'Bebidas'];

export const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Todas');
  const [quantities, setQuantities] = useState<{[key: number]: number}>({});

  const filteredProducts = activeCategory === 'Todas' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const updateQuantity = (id: number, delta: number) => {
    setQuantities(prev => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) + delta)
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="font-display text-4xl font-bold text-brand-brown mb-2">PRODUCTOS</h1>
        <div className="h-1 w-20 bg-brand-orange mx-auto"></div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full font-bold transition-all ${
              activeCategory === cat
                ? 'bg-brand-brown text-brand-yellow shadow-lg scale-105'
                : 'bg-white text-gray-600 hover:bg-brand-orange hover:text-white'
            }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row hover:shadow-2xl transition-shadow border border-brand-cream">
            {/* Image */}
            <div className="w-full md:w-2/5 h-48 md:h-auto relative overflow-hidden group">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
              />
            </div>
            
            {/* Content */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display text-xl font-bold text-brand-brown">{product.name}</h3>
                  <span className="bg-brand-yellow text-brand-brown text-sm font-bold px-2 py-1 rounded">
                    Bs. {product.price}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Actions */}
              <div className="mt-4">
                <div className="flex items-center justify-between gap-4">
                  
                  {/* Quantity Control */}
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                    <button 
                      onClick={() => updateQuantity(product.id, -1)}
                      className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="px-3 py-2 font-bold text-brand-brown w-10 text-center bg-white">
                      {quantities[product.id] || 1}
                    </span>
                    <button 
                      onClick={() => updateQuantity(product.id, 1)}
                      className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-2 flex-1 justify-end">
                    <button className="bg-brand-brown text-white px-3 py-2 rounded-lg text-xs font-bold uppercase hover:bg-opacity-90 transition-opacity">
                      Haz tu reserva
                    </button>
                    <button className="bg-brand-orange text-white px-4 py-2 rounded-lg text-xs font-bold uppercase hover:bg-brand-red transition-colors flex items-center gap-1 shadow-md">
                      <ShoppingCart size={14} />
                      Realiza tu pedido
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};