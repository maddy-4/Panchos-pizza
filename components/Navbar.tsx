import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu as MenuIcon, X, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount, toggleCart } = useCart();

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Nosotros', path: '/about' },
    { name: 'Catálogo', path: '/menu' },
    { name: 'Seguimiento', path: '/tracking' },
    { name: 'Calificar', path: '/reviews' },
    { name: 'Contacto', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-brand-brown text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
                 {/* Enlace directo a la imagen de Google Drive */}
                 <img 
                    src="https://drive.google.com/uc?export=view&id=1TAjlVJxNtI5HfY5sjXolLK6LskrN7HE5" 
                    alt="Pancho's Pizza Logo" 
                    className="h-16 w-auto object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://cdn-icons-png.flaticon.com/512/1404/1404945.png';
                    }}
                 />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'bg-brand-orange text-white shadow-md'
                        : 'text-brand-cream hover:bg-brand-red hover:text-white'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Cart Icon */}
          <div className="hidden md:block">
             <button 
                onClick={() => toggleCart(true)}
                className="p-2 rounded-full hover:bg-brand-orange transition-colors relative group"
             >
                <ShoppingCart className="h-6 w-6 text-brand-cream group-hover:text-white" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-brand-brown transform translate-x-1/4 -translate-y-1/4 bg-brand-yellow rounded-full border-2 border-brand-brown animate-fade-in">
                    {cartCount}
                  </span>
                )}
             </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-4 md:hidden">
             {/* Mobile Cart Button */}
             <button 
                onClick={() => toggleCart(true)}
                className="p-2 relative text-brand-cream hover:text-white"
             >
                <ShoppingCart className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 block h-4 w-4 rounded-full bg-brand-yellow ring-2 ring-brand-brown transform translate-x-1/2 -translate-y-1/2 text-[10px] text-brand-brown font-bold text-center leading-3 pt-0.5">
                    {cartCount}
                  </span>
                )}
             </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-brand-cream hover:text-white hover:bg-brand-orange focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <MenuIcon className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-brown border-t border-brand-red">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium ${
                    isActive
                      ? 'bg-brand-orange text-white'
                      : 'text-brand-cream hover:bg-brand-red hover:text-white'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};