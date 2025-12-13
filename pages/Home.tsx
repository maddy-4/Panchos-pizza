import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, Truck } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Banner / Hero */}
      <section className="relative h-[600px] w-full bg-brand-brown overflow-hidden">
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 z-10"></div>
        
        <img 
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" 
          alt="Delicious Pizza" 
          className="absolute inset-0 w-full h-full object-cover animate-fade-in"
        />
        
        <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-4 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-white/20">
             <Clock size={16} className="text-brand-yellow" />
             <span className="text-brand-yellow font-display text-sm font-bold tracking-wider">ABIERTO HOY | 12:00 - 22:00</span>
          </div>

          <h1 className="font-display text-5xl md:text-8xl font-bold text-white mb-6 drop-shadow-2xl leading-tight">
            SABOR <br/> <span className="text-brand-orange bg-white px-2 transform -skew-x-6 inline-block">AUTÉNTICO</span>
          </h1>
          
          <p className="text-gray-100 max-w-2xl mb-10 text-lg md:text-xl font-light leading-relaxed drop-shadow-md">
            Masa artesanal fresca, salsa de la casa y toppings premium. 
            <br className="hidden md:block" />
            La verdadera experiencia pizzera en La Paz.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/menu" 
                className="group relative bg-brand-orange text-white text-xl font-bold py-4 px-10 rounded-full hover:bg-brand-yellow hover:text-brand-brown transition-all shadow-[0_0_20px_rgba(227,100,20,0.5)] hover:shadow-[0_0_30px_rgba(251,139,36,0.6)] transform hover:-translate-y-1 flex items-center justify-center gap-2 overflow-hidden"
              >
                <span className="relative z-10">¡ORDENAR AHORA!</span>
                <ArrowRight className="relative z-10 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              </Link>
              
              <Link 
                to="/about" 
                className="bg-transparent border-2 border-white text-white text-xl font-bold py-4 px-10 rounded-full hover:bg-white hover:text-brand-brown transition-all"
              >
                Ver Promociones
              </Link>
          </div>
        </div>
        
        {/* Features banner */}
        <div className="absolute bottom-0 left-0 right-0 bg-brand-brown/90 backdrop-blur text-white py-4 z-20 border-t border-brand-orange/30">
            <div className="max-w-7xl mx-auto px-4 flex justify-around items-center text-xs md:text-sm font-bold uppercase tracking-widest text-brand-cream/80">
                <span className="flex items-center gap-2"><Star size={14} className="text-brand-yellow"/> Calidad Premium</span>
                <span className="flex items-center gap-2"><Truck size={14} className="text-brand-yellow"/> Envío Rápido</span>
                <span className="flex items-center gap-2"><Clock size={14} className="text-brand-yellow"/> Recién Horneado</span>
            </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-brown uppercase">
            Favoritos de la Casa
          </h2>
          <div className="h-1 w-24 bg-brand-orange mx-auto mt-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Pizza Hawaiana', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop', desc: 'El balance perfecto entre dulce y salado.' },
            { name: 'Carnívora Suprema', img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop', desc: 'Para los verdaderos amantes de la carne.' },
            { name: '4 Quesos', img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop', desc: 'Mozzarella, parmesano, gorgonzola y provolone.' }
          ].map((pizza, idx) => (
            <Link key={idx} to="/menu" className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer h-80 block">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10"></div>
              <img src={pizza.img} alt={pizza.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/60 to-transparent z-20 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <h3 className="text-white font-display text-2xl font-bold mb-1">{pizza.name}</h3>
                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 mb-2">{pizza.desc}</p>
                <div className="flex items-center text-brand-yellow">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Promos */}
      <section className="max-w-7xl mx-auto px-4 w-full mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Promo 1 - COMBO FAMILIA */}
          <div className="bg-brand-yellow/20 border-2 border-brand-orange rounded-3xl p-6 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden group hover:bg-brand-yellow/30 transition-colors">
            <div className="absolute -right-10 -top-10 bg-brand-red text-white w-32 h-32 flex items-end justify-center pb-4 transform rotate-45 font-bold z-10 shadow-lg shadow-brand-red/30">
              OFERTA
            </div>
            {/* Imagen actualizada y funcional de un banquete familiar */}
            <img src="https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=600&auto=format&fit=crop" alt="Combo Familia" className="w-full md:w-1/2 h-56 object-cover rounded-2xl shadow-lg transform group-hover:rotate-2 transition-transform duration-500" />
            <div className="flex-1 text-center md:text-left z-10">
              <h3 className="font-display text-3xl font-bold text-brand-brown mb-2 leading-none">COMBO <br/>FAMILIA</h3>
              <p className="text-gray-700 text-sm mb-6 font-medium">1 Pizza Grande + Refresco 2L + Acompañamiento a elección.</p>
              <Link to="/menu" className="bg-brand-brown text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-brand-orange transition-colors inline-flex items-center gap-2 shadow-lg">
                PEDIR COMBO <ArrowRight size={16}/>
              </Link>
            </div>
          </div>

          {/* Promo 2 */}
          <div className="bg-brand-red/10 border-2 border-brand-red rounded-3xl p-6 flex flex-col md:flex-row items-center gap-6 group hover:bg-brand-red/20 transition-colors">
            <div className="flex-1 text-center md:text-right order-2 md:order-1">
              <div className="inline-block bg-brand-red text-white px-3 py-1 rounded-lg font-bold text-xs uppercase tracking-widest mb-3 shadow-md">
                SOLO MARTES
              </div>
              <h3 className="font-display text-3xl font-bold text-brand-red mb-2">2x1 EN MEDIANAS</h3>
              <p className="text-gray-700 text-sm mb-6 font-medium">Compra una pizza mediana clásica y llévate la segunda totalmente gratis.</p>
              
               <Link to="/menu" className="text-brand-red font-bold text-lg hover:underline inline-flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                Ver Menú <ArrowRight className="w-5 h-5"/>
              </Link>
            </div>
            <img src="https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&auto=format&fit=crop" alt="2x1 Pizza" className="w-full md:w-1/2 h-56 object-cover rounded-2xl shadow-lg order-1 md:order-2 transform group-hover:-rotate-2 transition-transform duration-500" />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="bg-brand-orange py-16 text-center text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        <div className="relative z-10 px-4">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 drop-shadow-md">¿Tienes hambre? <br/>No esperes más.</h2>
            <Link to="/menu" className="bg-white text-brand-orange text-xl font-bold py-4 px-12 rounded-full hover:bg-brand-brown hover:text-white transition-all shadow-xl hover:shadow-2xl inline-block transform hover:-translate-y-1">
            ¡HAZ TU PEDIDO AHORA!
            </Link>
        </div>
      </div>
    </div>
  );
};