import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { Tracking } from './pages/Tracking';
import { ContactReviews } from './pages/ContactReviews';
import { Reviews } from './pages/Reviews';
import { About } from './pages/About';
import { CartProvider } from './context/CartContext';
import { CartSidebar } from './components/CartSidebar';

const App: React.FC = () => {
  return (
    <CartProvider>
      <HashRouter>
        <div className="min-h-screen flex flex-col bg-brand-cream">
          <Navbar />
          <CartSidebar /> {/* El carrito vive aquí para superponerse a todo */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/tracking" element={<Tracking />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/contact" element={<ContactReviews />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </CartProvider>
  );
};

export default App;