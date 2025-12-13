import React from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

export const ContactReviews: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
            <h1 className="font-display text-4xl font-bold text-brand-brown">CONTÁCTANOS</h1>
            <div className="h-1 w-20 bg-brand-orange mx-auto mt-4"></div>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                Estamos aquí para atenderte. ¿Tienes alguna pregunta sobre nuestros productos, servicios o tu pedido?
            </p>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
        
        {/* Contact Info Column */}
        <div className="bg-brand-brown p-10 text-white flex flex-col justify-between relative overflow-hidden">
           <div className="relative z-10 space-y-8">
                <div>
                    <h3 className="font-display text-2xl font-bold text-brand-yellow mb-6">Información</h3>
                    
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="bg-white/10 p-3 rounded-lg">
                                <Phone className="text-brand-yellow w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-brand-cream text-sm uppercase mb-1">Llámanos</h4>
                                <p className="text-xl font-bold text-white">+591 76501174</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-white/10 p-3 rounded-lg">
                                <MapPin className="text-brand-yellow w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-brand-cream text-sm uppercase mb-1">Visítanos</h4>
                                <p className="text-white leading-relaxed">Av. Evadidos del Paraguay zona Villa Bolívar A,<br/>La Paz, Bolivia</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-white/10 p-3 rounded-lg">
                                <Mail className="text-brand-yellow w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-brand-cream text-sm uppercase mb-1">Escríbenos</h4>
                                <p className="text-white">panchos@gmail.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10">
                    <h4 className="font-bold text-brand-yellow mb-2">Horarios de Atención</h4>
                    <p className="text-brand-cream">Lunes a Domingo: 12:00 PM - 10:00 PM</p>
                </div>
           </div>
           
           {/* Decorative circles */}
           <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand-orange/20 rounded-full blur-3xl"></div>
           <div className="absolute -top-20 -left-20 w-64 h-64 bg-brand-yellow/10 rounded-full blur-3xl"></div>
        </div>

        {/* Form Column */}
        <div className="p-10">
            <h3 className="font-display text-2xl font-bold text-brand-brown mb-6">Envíanos un Mensaje</h3>
            <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase">Nombre</label>
                        <input type="text" className="w-full bg-brand-cream border border-transparent focus:border-brand-orange focus:bg-white p-3 rounded-lg transition-all outline-none text-brand-brown" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase">Teléfono</label>
                        <input type="tel" className="w-full bg-brand-cream border border-transparent focus:border-brand-orange focus:bg-white p-3 rounded-lg transition-all outline-none text-brand-brown" />
                    </div>
                </div>
                
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Correo Electrónico</label>
                    <input type="email" className="w-full bg-brand-cream border border-transparent focus:border-brand-orange focus:bg-white p-3 rounded-lg transition-all outline-none text-brand-brown" />
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Mensaje</label>
                    <textarea rows={4} className="w-full bg-brand-cream border border-transparent focus:border-brand-orange focus:bg-white p-3 rounded-lg transition-all outline-none text-brand-brown resize-none"></textarea>
                </div>

                <button type="button" className="w-full bg-brand-orange text-white font-bold py-4 rounded-xl hover:bg-brand-brown transition-colors shadow-lg flex items-center justify-center gap-2">
                    ENVIAR MENSAJE <Send size={18} />
                </button>
            </form>
        </div>

      </div>
    </div>
  );
};