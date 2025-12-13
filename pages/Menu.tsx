import React, { useState, useEffect } from 'react';
import { Product, Option } from '../types';
import { Plus, Minus, ShoppingCart, Loader, AlertCircle, Database, ServerOff, CalendarClock } from 'lucide-react';
import { useCart } from '../context/CartContext';

// --- DATOS OFICIALES PANCHO'S PIZZA ---
const CLIENT_MOCK_PRODUCTS: Product[] = [
  // CLÁSICAS
  { id: 1, nombre: "Tradicional Jamón & Queso", descripcion: "Jamón seleccionado y abundante queso mozzarella fundido.", precio: 35, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500", category_normalized: "Clásicas", is_combo: false },
  { id: 2, nombre: "Napolitana", descripcion: "Salsa de tomate natural, jamón y queso mozzarella derretido.", precio: 42, image: "https://images.unsplash.com/photo-1574126154517-d1e0d89e7344?w=500", category_normalized: "Clásicas", is_combo: false },
  { id: 3, nombre: "Española", descripcion: "Jamón, salchicha, tomate fresco, morrón y queso mozzarella.", precio: 45, image: "https://images.unsplash.com/photo-1593560708920-63878415c72e?w=500", category_normalized: "Clásicas", is_combo: false },
  { id: 4, nombre: "Carnívora", descripcion: "Jamón, chorizo español y queso mozzarella.", precio: 48, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500", category_normalized: "Clásicas", is_combo: false },
  { id: 5, nombre: "Hawaiana", descripcion: "Piña dulce, jamón, tomates cherry y queso mozzarella.", precio: 40, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500", category_normalized: "Clásicas", is_combo: false },
  
  // ESPECIALES
  { id: 6, nombre: "Tocino", descripcion: "Jamón tostado, tocino crujiente y queso mozzarella.", precio: 58, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500", category_normalized: "Especiales", is_combo: false },
  { id: 7, nombre: "Vegetariana", descripcion: "Tomate fresco, champiñones, morrón, aceitunas verdes, motecitos y queso mozzarella.", precio: 50, image: "https://images.unsplash.com/photo-1584365685547-9a5fb6f3a70c?w=500", category_normalized: "Especiales", is_combo: false },

  // BEBIDAS
  { id: 8, nombre: "Refresco (Coca-Cola 2L)", descripcion: "Presentación de 2 litros.", precio: 16, image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500", category_normalized: "Bebidas", is_combo: false },
  { id: 9, nombre: "Jugo (2L)", descripcion: "Presentación de 2 litros, sabor a fruta natural.", precio: 18, image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500", category_normalized: "Bebidas", is_combo: false },

  // COMBOS
  { id: 10, nombre: "Combo Familiar Estándar", descripcion: "2 Pizzas medianas (Clásicas) + 1 Bebida grande. Ideal para 4-5 personas.", precio: 110, image: "https://images.unsplash.com/photo-1517244683847-745431d51edf?w=500", category_normalized: "Combos", is_combo: true },
  { id: 11, nombre: "Combo Familiar Premium", descripcion: "3 Pizzas medianas (A elección) + 2 Bebidas grandes. Ideal para 5-6 personas.", precio: 150, image: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=500", category_normalized: "Combos", is_combo: true },
];

const CLIENT_MOCK_OPTIONS: Option[] = [
    { id: 1, nombre: "Extra Queso", precio: 8 },
    { id: 2, nombre: "Aceitunas", precio: 5 },
    { id: 3, nombre: "Morrón", precio: 5 },
    { id: 4, nombre: "Motecitos", precio: 5 },
    { id: 5, nombre: "Borde Relleno", precio: 12 }
];
// ----------------------------------------

const categories = ['Todas', 'Clásicas', 'Especiales', 'Combos', 'Bebidas'];

export const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Todas');
  const [quantities, setQuantities] = useState<{[key: string]: number}>({});
  const [products, setProducts] = useState<Product[]>([]);
  const [options, setOptions] = useState<Option[]>([]);
  const [loading, setLoading] = useState(true);
  
  // En modo estático (GitHub Pages), forzamos 'mock' para evitar errores de red.
  const source = 'mock'; 

  const { addToCart, toggleCart } = useCart();

  useEffect(() => {
    // Optimización para GitHub Pages:
    // No intentamos conectar a PHP. Cargamos los datos directamente.
    setProducts(CLIENT_MOCK_PRODUCTS);
    setOptions(CLIENT_MOCK_OPTIONS);
    setLoading(false);
  }, []);

  const filteredProducts = activeCategory === 'Todas' 
    ? products 
    : products.filter(p => p.category_normalized === activeCategory);

  const getProductId = (product: Product) => product.is_combo ? product.id_combo || product.id : product.id_producto || product.id;
  
  const getQuantityKey = (product: Product) => {
    const id = getProductId(product);
    return product.is_combo ? `c_${id}` : `p_${id}`;
  };

  const updateLocalQuantity = (product: Product, delta: number) => {
    const key = getQuantityKey(product);
    setQuantities(prev => ({
      ...prev,
      [key]: Math.max(1, (prev[key] || 1) + delta)
    }));
  };

  const getLocalQuantity = (product: Product) => quantities[getQuantityKey(product)] || 1;

  const handleAddToCart = (product: Product) => {
      const qty = getLocalQuantity(product);
      addToCart(product, qty);
      const key = getQuantityKey(product);
      setQuantities(prev => ({ ...prev, [key]: 1 }));
  };

  const handleReserve = (product: Product) => {
      handleAddToCart(product);
      toggleCart(true); 
  };

  if (loading) {
      return <div className="flex justify-center items-center min-h-[50vh]"><Loader className="animate-spin text-brand-orange w-12 h-12" /></div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-10 relative">
        <h1 className="font-display text-4xl font-bold text-brand-brown mb-2">NUESTRO MENÚ</h1>
        <div className="h-1 w-20 bg-brand-orange mx-auto mb-4"></div>
        <p className="text-gray-500 max-w-2xl mx-auto">Rebanadas de historia y sabor auténtico.</p>
        
        {/* Indicador discreto de modo (Estático) */}
        <div className="absolute top-0 right-0 hidden md:flex items-center gap-2 text-xs font-mono px-3 py-1 rounded-full bg-gray-50 text-gray-400 border border-gray-100 opacity-60 hover:opacity-100 transition-opacity">
            <ServerOff size={10} className="text-orange-400" /><span>Static Mode</span>
        </div>
      </div>

      {/* Categories Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full font-bold transition-all ${
              activeCategory === cat ? 'bg-brand-brown text-brand-yellow shadow-lg scale-105' : 'bg-white text-gray-600 hover:bg-brand-orange hover:text-white'
            }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
        {filteredProducts.map((product, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row hover:shadow-2xl transition-shadow border border-brand-cream animate-fade-in-up">
            <div className="w-full md:w-2/5 h-48 md:h-auto relative overflow-hidden group bg-gray-100">
              <img 
                src={product.image} 
                alt={product.nombre} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                onError={(e) => (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500'}
              />
              {product.is_combo && <div className="absolute top-2 left-2 bg-brand-red text-white text-xs font-bold px-2 py-1 rounded shadow z-10">FAMILIAR</div>}
            </div>
            
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display text-xl font-bold text-brand-brown leading-tight">{product.nombre}</h3>
                  <span className="bg-brand-yellow text-brand-brown text-sm font-bold px-2 py-1 rounded whitespace-nowrap ml-2">Bs. {product.precio}</span>
                </div>
                <p className="text-gray-600 text-sm mb-3 leading-relaxed line-clamp-2">{product.descripcion}</p>
              </div>

              <div className="mt-auto">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden h-9">
                    <button onClick={() => updateLocalQuantity(product, -1)} className="px-2 h-full bg-gray-50 hover:bg-gray-200 text-gray-600"><Minus size={14} /></button>
                    <span className="px-2 font-bold text-brand-brown w-8 text-center bg-white text-sm">{getLocalQuantity(product)}</span>
                    <button onClick={() => updateLocalQuantity(product, 1)} className="px-2 h-full bg-gray-50 hover:bg-gray-200 text-gray-600"><Plus size={14} /></button>
                  </div>

                  <button 
                    onClick={() => handleAddToCart(product)}
                    className="bg-brand-orange text-white px-3 py-2 rounded-lg text-xs font-bold uppercase hover:bg-brand-red transition-colors flex items-center gap-2 shadow-md flex-1 justify-center h-9 active:scale-95"
                  >
                    <ShoppingCart size={16} /> <span>Agregar</span>
                  </button>
                  
                  {/* Botón de Reserva Rápida */}
                  <button 
                    onClick={() => handleReserve(product)}
                    className="bg-brand-brown text-brand-yellow px-2 py-2 rounded-lg hover:bg-gray-800 transition-colors h-9 w-9 flex items-center justify-center tooltip"
                    title="Reservar Producto"
                  >
                    <CalendarClock size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Opciones / Toppings Section */}
      {options.length > 0 && (
          <div className="bg-brand-cream/50 rounded-3xl p-8 border-2 border-brand-yellow border-dashed animate-fade-in">
            <div className="text-center mb-8">
                <h2 className="font-display text-2xl font-bold text-brand-brown uppercase">Personaliza tu Pizza</h2>
                <p className="text-gray-600">Agrega estos toppings especiales a tu orden (Indícalo en las notas del checkout).</p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
                {options.map((opt) => (
                    <div key={opt.id} className="bg-white px-6 py-3 rounded-full shadow-sm border border-brand-orange/20 flex items-center gap-3 select-none">
                        <div className="bg-brand-yellow/20 p-1 rounded-full"><Plus size={14} className="text-brand-brown" /></div>
                        <span className="font-bold">{opt.nombre}</span>
                        <span className="text-sm opacity-70 ml-1 font-mono">+Bs{opt.precio}</span>
                    </div>
                ))}
            </div>
          </div>
      )}
    </div>
  );
};