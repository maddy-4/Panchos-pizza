import React from 'react';
import { Facebook, Instagram, Twitter, Phone, MapPin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-brown text-white pt-10 pb-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-display text-2xl font-bold text-brand-yellow mb-4">Pancho's Pizza</h3>
            <p className="text-gray-300 text-center md:text-left mb-4">
              Sabor auténtico y tradición en cada rebanada. La mejor pizza de la ciudad entregada en tu puerta.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-brand-yellow hover:text-brand-orange"><Facebook /></a>
              <a href="#" className="text-brand-yellow hover:text-brand-orange"><Instagram /></a>
              <a href="#" className="text-brand-yellow hover:text-brand-orange"><Twitter /></a>
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-display text-xl font-bold mb-4">Contacto</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-brand-orange" />
                <span className="text-gray-300">Av. Evadidos del Paraguay, La Paz</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-brand-orange" />
                <span className="text-gray-300">+591 76501174</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-brand-orange" />
                <span className="text-gray-300">panchos@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-display text-xl font-bold mb-4">Horarios</h4>
            <p className="text-gray-300">Lunes - Domingo</p>
            <p className="text-brand-yellow font-bold text-lg">12:00 PM - 10:00 PM</p>
            <button className="mt-4 bg-brand-orange text-white px-6 py-2 rounded-full font-bold hover:bg-brand-yellow hover:text-brand-brown transition-colors">
              Pedir Ahora
            </button>
          </div>
        </div>
        
        <div className="border-t border-brand-red mt-10 pt-6 text-center text-sm text-gray-400">
          <p>Copyright © Pancho's Pizza 2025. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};