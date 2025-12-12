import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Banner / Hero */}
      <section className="relative h-[500px] w-full bg-brand-brown overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" 
          alt="Delicious Pizza" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-4">
          <span className="text-brand-yellow font-display text-2xl mb-2 animate-bounce">12-11/2025 | 10:00-22:00</span>
          <h1 className="font-display text-6xl md:text-8xl font-bold text-white mb-4 drop-shadow-lg">
            SABOR <br/> <span className="text-brand-orange">AUTÉNTICO</span>
          </h1>
          <p className="text-gray-200 max-w-2xl mb-8 text-lg">
            Toppings de calidad. Pedido rápido y entrega caliente.
          </p>
          <Link to="/menu" className="bg-brand-orange text-white text-xl font-bold py-3 px-8 rounded-full hover:bg-brand-yellow hover:text-brand-brown transition-transform hover:scale-105 shadow-xl border-2 border-transparent hover:border-brand-brown">
            ¡RESERVA AHORA!
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-brown uppercase">
            Productos Destacados
          </h2>
          <div className="h-1 w-24 bg-brand-orange mx-auto mt-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Pizza Hawaiana', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop' },
            { name: 'Pizza Carnívora', img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop' },
            { name: 'Pizza de Queso', img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop' }
          ].map((pizza, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10"></div>
              <img src={pizza.img} alt={pizza.name} className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent z-20">
                <h3 className="text-white font-display text-xl font-bold">{pizza.name}</h3>
                <div className="flex items-center text-brand-yellow mt-1">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Promos */}
      <section className="max-w-7xl mx-auto px-4 w-full mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Promo 1 */}
          <div className="bg-brand-yellow/20 border-2 border-brand-orange rounded-xl p-6 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden group hover:bg-brand-yellow/30 transition-colors">
            <div className="absolute -right-10 -top-10 bg-brand-red text-white w-32 h-32 flex items-end justify-center pb-4 transform rotate-45 font-bold z-10 shadow-lg">
              OFERTA
            </div>
            <img src="https://images.unsplash.com/photo-1593560708920-63878415c72e?w=500&auto=format&fit=crop" alt="Family Pack" className="w-full md:w-1/2 h-48 object-cover rounded-lg shadow-md" />
            <div className="flex-1 text-center md:text-left">
              <h3 className="font-display text-2xl font-bold text-brand-brown mb-2">¡PIZZA FAMILIAR!</h3>
              <p className="text-gray-700 text-sm mb-4">De hasta 5 ingredientes a tu elección. Ideal para compartir.</p>
              <button className="bg-brand-brown text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-brand-orange transition-colors">
                PEDIR PACK
              </button>
            </div>
          </div>

          {/* Promo 2 */}
          <div className="bg-brand-red/10 border-2 border-brand-red rounded-xl p-6 flex flex-col md:flex-row items-center gap-6 group hover:bg-brand-red/20 transition-colors">
            <div className="flex-1 text-center md:text-right order-2 md:order-1">
              <h3 className="font-display text-2xl font-bold text-brand-red mb-2">LAS MEJORES PIZZAS</h3>
              <p className="text-gray-700 text-sm mb-4">Aprovecha la promo 2x1 en pizzas medianas todos los martes.</p>
              <div className="inline-block bg-brand-red text-white px-3 py-1 rounded font-bold text-xs uppercase tracking-widest mb-3">
                2x1 MARTES
              </div>
              <br/>
               <Link to="/menu" className="text-brand-red font-bold hover:underline inline-flex items-center gap-1">
                Ver Menú <ArrowRight className="w-4 h-4"/>
              </Link>
            </div>
            <img src="https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&auto=format&fit=crop" alt="2x1 Pizza" className="w-full md:w-1/2 h-48 object-cover rounded-lg shadow-md order-1 md:order-2" />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="bg-brand-orange py-12 text-center text-white">
        <h2 className="font-display text-3xl font-bold mb-6">¿Tienes hambre? No esperes más.</h2>
        <Link to="/menu" className="bg-white text-brand-orange text-xl font-bold py-4 px-10 rounded-full hover:bg-brand-brown hover:text-white transition-all shadow-lg inline-block">
          ¡HAZ TU PEDIDO AHORA!!
        </Link>
      </div>
    </div>
  );
};