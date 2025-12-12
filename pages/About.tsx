import React from 'react';
import { Target, Eye, ChevronRight } from 'lucide-react';

export const About: React.FC = () => {
  // Updated with new, fresh images
  const carouselImages = [
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1593560708920-63878415c72e?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&auto=format&fit=crop',
  ];

  return (
    <div className="flex flex-col gap-16 pb-16">
      
      {/* Hero / History Section - Image Removed */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 text-center">
        <h2 className="font-display text-5xl md:text-6xl font-bold text-brand-brown mb-8 relative inline-block">
          HISTORIA <span className="text-brand-orange">BREVE</span>
          <div className="absolute -bottom-2 left-0 right-0 h-2 bg-brand-yellow rounded-full"></div>
        </h2>
        
        <div className="prose prose-xl text-gray-700 leading-relaxed mx-auto bg-white p-8 rounded-3xl shadow-xl border border-brand-cream">
            <p className="mb-6">
            Inició en 2019 con un pequeño local. Hoy, tras seis años de dedicación y
            esfuerzo, han logrado consolidarse y operar de manera óptima,
            ofreciendo un ambiente acogedor y un servicio de calidad que se adapta
            a las necesidades de sus clientes.
            </p>
            <p className="font-medium text-brand-brown">
            Cada pizza que horneamos cuenta una historia de tradición, utilizando solo los
            ingredientes más frescos para llevar el auténtico sabor a tu mesa.
            </p>
        </div>
      </section>

      {/* Product Carousel Section */}
      <section className="bg-brand-brown py-16 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-10 bg-gradient-to-b from-brand-cream to-transparent opacity-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 mb-8 flex justify-between items-end">
            <h3 className="font-display text-3xl font-bold text-brand-yellow tracking-wide">NUESTROS CLÁSICOS</h3>
            <span className="text-white text-sm flex items-center gap-1 opacity-80 animate-pulse">Desliza para ver más <ChevronRight size={16}/></span>
        </div>
        
        {/* Carousel Container */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 px-4 md:px-12 scrollbar-hide">
            {carouselImages.map((img, index) => (
                <div key={index} className="snap-center shrink-0 w-72 h-72 md:w-96 md:h-96 relative rounded-2xl overflow-hidden shadow-2xl border-4 border-brand-orange/30 transform transition-transform hover:scale-105 duration-300">
                    <img src={img} alt={`Pizza Especialidad ${index + 1}`} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                        <span className="text-white font-display font-bold text-xl drop-shadow-md">Especialidad #{index + 1}</span>
                    </div>
                </div>
            ))}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
            
            {/* Mission */}
            <div className="bg-white p-10 rounded-[2rem] shadow-xl border-b-8 border-brand-red flex flex-col items-center text-center relative overflow-hidden group transition-all duration-300 hover:shadow-2xl">
                <div className="absolute top-0 right-0 w-40 h-40 bg-brand-red/5 rounded-bl-[100%] transition-transform group-hover:scale-110"></div>
                <div className="bg-brand-cream p-5 rounded-full mb-6 relative z-10 text-brand-red shadow-sm group-hover:bg-brand-red group-hover:text-white transition-colors duration-300">
                    <Target size={48} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-3xl font-bold text-brand-brown mb-4 uppercase tracking-widest">Misión</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                    Ofrecer experiencias culinarias memorables a través de pizzas artesanales, 
                    que fusionen la tradición con un servicio excepcional.
                </p>
            </div>

            {/* Vision */}
            <div className="bg-white p-10 rounded-[2rem] shadow-xl border-b-8 border-brand-orange flex flex-col items-center text-center relative overflow-hidden group transition-all duration-300 hover:shadow-2xl">
                <div className="absolute top-0 left-0 w-40 h-40 bg-brand-orange/5 rounded-br-[100%] transition-transform group-hover:scale-110"></div>
                <div className="bg-brand-cream p-5 rounded-full mb-6 relative z-10 text-brand-orange shadow-sm group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
                    <Eye size={48} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-3xl font-bold text-brand-brown mb-4 uppercase tracking-widest">Visión</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                    Ser un referente gastronómico en la ciudad de El Alto, destacando por 
                    la innovación en sabores e ingredientes.
                </p>
            </div>

        </div>
      </section>

    </div>
  );
};