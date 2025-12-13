import React, { useState } from 'react';
import { Star, Send, ThumbsUp } from 'lucide-react';

export const Reviews: React.FC = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
      return (
          <div className="max-w-2xl mx-auto px-4 py-20 text-center animate-fade-in">
              <div className="w-24 h-24 bg-brand-green-100 text-brand-orange bg-brand-cream rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <ThumbsUp size={48} />
              </div>
              <h2 className="font-display text-4xl font-bold text-brand-brown mb-4">¡Gracias por tu opinión!</h2>
              <p className="text-gray-600 text-lg">Tu comentario nos ayuda a preparar mejores pizzas cada día.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-8 text-brand-orange font-bold underline hover:text-brand-brown"
              >
                  Calificar otro pedido
              </button>
          </div>
      )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="font-display text-4xl font-bold text-brand-brown uppercase">Califica tu Pedido</h1>
        <div className="h-1 w-24 bg-brand-orange mx-auto mt-4 mb-4"></div>
        <p className="text-gray-600 max-w-2xl mx-auto">
            ¿Disfrutaste tu pizza? Cuéntanos tu experiencia. Tus comentarios son el ingrediente secreto de nuestro éxito.
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border-t-8 border-brand-yellow">
          <div className="p-8 md:p-12">
             
             {/* Star Rating Section */}
             <div className="flex flex-col items-center mb-10">
                 <span className="text-brand-brown font-bold uppercase tracking-widest mb-4">Satisfacción General</span>
                 <div className="flex justify-center gap-3">
                   {[1, 2, 3, 4, 5].map((star) => (
                     <button
                        key={star}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(star)}
                        className="transition-transform hover:scale-125 focus:outline-none"
                     >
                       <Star 
                          size={48} 
                          className={`${(hoverRating || rating) >= star ? 'fill-brand-yellow text-brand-yellow drop-shadow-md' : 'fill-gray-100 text-gray-300'} transition-all duration-200`}
                       />
                     </button>
                   ))}
                 </div>
                 <span className="mt-2 text-brand-orange font-medium h-6">
                    {hoverRating === 1 && "Muy mala"}
                    {hoverRating === 2 && "Mala"}
                    {hoverRating === 3 && "Regular"}
                    {hoverRating === 4 && "Buena"}
                    {hoverRating === 5 && "¡Excelente!"}
                 </span>
             </div>

             <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-8">
                 {/* Detailed Ratings */}
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-b border-gray-100 py-8">
                   {[
                     { label: 'Tiempo de Entrega', icon: '⏱️' },
                     { label: 'Temperatura', icon: '🔥' },
                     { label: 'Sabor', icon: '🍕' }
                   ].map((item, idx) => (
                     <div key={idx} className="flex flex-col items-center gap-2">
                       <span className="text-2xl">{item.icon}</span>
                       <span className="font-bold text-brand-brown text-sm uppercase">{item.label}</span>
                       <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map(s => (
                            <Star key={s} size={16} className="text-brand-orange fill-brand-orange opacity-40 hover:opacity-100 cursor-pointer" />
                          ))}
                       </div>
                     </div>
                   ))}
                 </div>

                 {/* Comments */}
                 <div className="space-y-2">
                    <label className="block text-brand-brown font-bold uppercase text-sm">Comentarios Adicionales</label>
                    <textarea 
                        className="w-full bg-brand-cream border-2 border-transparent focus:border-brand-orange rounded-xl p-4 text-brand-brown placeholder-brand-brown/40 outline-none transition-all resize-none"
                        rows={4}
                        placeholder="Escribe aquí si hubo algún inconveniente o si quieres felicitar al chef..."
                    ></textarea>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="block text-brand-brown font-bold uppercase text-sm">Número de Pedido (Opcional)</label>
                        <input type="text" className="w-full bg-gray-50 p-3 rounded-lg border border-gray-200 outline-none focus:border-brand-orange" placeholder="#1234" />
                     </div>
                     <div className="space-y-2">
                        <label className="block text-brand-brown font-bold uppercase text-sm">Email (Opcional)</label>
                        <input type="email" className="w-full bg-gray-50 p-3 rounded-lg border border-gray-200 outline-none focus:border-brand-orange" placeholder="tu@email.com" />
                     </div>
                 </div>

                 <button className="w-full bg-brand-orange text-white font-bold py-4 rounded-xl hover:bg-brand-brown transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 transform hover:-translate-y-1">
                    ENVIAR CALIFICACIÓN <Send size={20} />
                 </button>
             </form>
          </div>
      </div>
    </div>
  );
};