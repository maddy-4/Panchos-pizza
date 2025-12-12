import React, { useState } from 'react';
import { CheckCircle, ChefHat, Truck, MapPin, Search } from 'lucide-react';

export const Tracking: React.FC = () => {
  const [orderId, setOrderId] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [orderStatus, setOrderStatus] = useState<number | null>(null);

  // Simulate finding an order
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;

    setIsSearching(true);
    setOrderStatus(null);

    // Simulate network request
    setTimeout(() => {
      setIsSearching(false);
      setOrderStatus(orderId === '1234' ? 4 : 3);
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      
      {/* Search Header */}
      <div className="text-center mb-10">
        <h2 className="font-display text-3xl font-bold text-brand-brown uppercase mb-4">
          Rastrea tu Pedido
        </h2>
        <form onSubmit={handleSearch} className="flex max-w-md mx-auto relative mb-8">
            <input 
                type="text" 
                placeholder="Nº Pedido (ej: 1234)" 
                className="w-full pl-6 pr-14 py-3 rounded-full border-2 border-brand-orange focus:outline-none focus:border-brand-brown shadow-md"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
            />
            <button 
                type="submit"
                className="absolute right-1 top-1 bottom-1 bg-brand-orange text-white p-2 rounded-full hover:bg-brand-brown transition-colors"
            >
                <Search size={20} />
            </button>
        </form>

        {/* Stopwatch / Timer Display (Visual) */}
        {orderStatus && orderStatus < 4 && (
            <div className="animate-fade-in">
                <p className="text-brand-brown font-bold mb-2 uppercase text-sm tracking-widest">Tiempo Estimado de Entrega</p>
                <div className="inline-block border-4 border-brand-orange rounded-lg px-8 py-4 bg-white shadow-xl">
                    <span className="font-mono text-5xl font-bold text-brand-brown tracking-wider">35 : 00</span>
                </div>
            </div>
        )}
      </div>

      {isSearching && (
          <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-orange mx-auto mb-4"></div>
              <p className="text-brand-brown font-bold animate-pulse">Buscando pedido...</p>
          </div>
      )}

      {/* Tracking Status */}
      {orderStatus && !isSearching && (
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 mb-8 animate-fade-in-up">
        <h3 className="font-display text-2xl font-bold text-center text-brand-brown mb-8 uppercase">
          Estado: <span className="text-brand-orange">{orderStatus === 4 ? 'Entregado' : 'En Camino'}</span>
        </h3>

        <div className="relative mb-8">
          {/* Connecting Line */}
          <div className="absolute left-8 top-8 bottom-8 w-1 bg-gray-200 md:left-10 z-0"></div>
          <div 
            className="absolute left-8 top-8 w-1 bg-brand-orange md:left-10 z-0 transition-all duration-1000"
            style={{ height: `${((orderStatus - 1) / 3) * 100}%` }}
          ></div>
          
          <div className="space-y-8 relative z-10">
            <TrackingStep 
                icon={<CheckCircle size={28} />} 
                title="Confirmado" 
                desc="Su pedido ha sido recibido." 
                active={orderStatus >= 1} 
                current={orderStatus === 1}
            />
            <TrackingStep 
                icon={<ChefHat size={28} />} 
                title="En Preparación" 
                desc="Nuestros chefs están cocinando." 
                active={orderStatus >= 2} 
                current={orderStatus === 2}
            />
            <TrackingStep 
                icon={<Truck size={28} />} 
                title="En Camino" 
                desc="El repartidor va hacia tu ubicación." 
                active={orderStatus >= 3} 
                current={orderStatus === 3}
            />
            <TrackingStep 
                icon={<MapPin size={28} />} 
                title="Entregado" 
                desc="¡Disfruta tu pizza!" 
                active={orderStatus >= 4} 
                current={orderStatus === 4}
            />
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="bg-gray-200 rounded-xl overflow-hidden h-64 w-full shadow-inner relative group border-2 border-white">
            <div className="absolute inset-0 flex items-center justify-center">
                <img src="https://mt1.google.com/vt/lyrs=m&x=1325&y=3143&z=13" alt="Map Background" className="w-full h-full object-cover opacity-80" />
                
                {orderStatus === 3 && (
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                         <div className="w-20 h-20 bg-brand-orange/30 rounded-full animate-ping absolute"></div>
                         <div className="w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center relative z-10 border-2 border-brand-brown">
                             <Truck className="text-brand-brown" size={24} />
                         </div>
                    </div>
                )}
                 {orderStatus === 4 && (
                     <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                         <MapPin className="text-brand-red w-12 h-12 drop-shadow-xl animate-bounce" fill="currentColor" />
                     </div>
                 )}
            </div>
             <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow text-xs font-bold text-brand-brown">
                Actualizado hace 1 min
             </div>
        </div>
      </div>
      )}
    </div>
  );
};

const TrackingStep = ({ icon, title, desc, active, current }: { icon: React.ReactNode, title: string, desc: string, active: boolean, current: boolean }) => (
    <div className={`flex items-center gap-6 transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-40'}`}>
        <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center border-4 border-white shadow-lg transition-colors duration-500 ${active ? 'bg-brand-orange text-white' : 'bg-gray-200 text-gray-400'} ${current ? 'ring-4 ring-brand-yellow/50 scale-110' : ''}`}>
            {icon}
        </div>
        <div className={`px-6 py-3 rounded-lg flex-1 border transition-all duration-500 ${current ? 'bg-white border-brand-orange shadow-lg transform translate-x-2' : 'bg-gray-50 border-gray-100'}`}>
            <h4 className={`font-bold text-lg uppercase ${active ? 'text-brand-brown' : 'text-gray-500'}`}>{title}</h4>
            <p className="text-xs opacity-80">{desc}</p>
        </div>
    </div>
);