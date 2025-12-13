import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, MapPin, User, FileText, Calendar, Truck, Store, ArrowLeft, Copy, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

type CheckoutStep = 'cart' | 'details' | 'success';
type OrderType = 'delivery' | 'pickup' | 'reservation';

export const CartSidebar: React.FC = () => {
  const { 
    cart, 
    isCartOpen, 
    toggleCart, 
    removeFromCart, 
    updateQuantity, 
    cartTotal,
    clearCart
  } = useCart();
  
  const navigate = useNavigate();
  const [step, setStep] = useState<CheckoutStep>('cart');
  const [generatedOrderId, setGeneratedOrderId] = useState('');
  const [copied, setCopied] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
      name: '',
      phone: '',
      address: '',
      notes: '', 
      orderType: 'delivery' as OrderType,
      date: '',
      time: ''
  });

  if (!isCartOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validaciones
    if (!formData.name || !formData.phone) {
        alert("Por favor completa nombre y teléfono.");
        return;
    }
    if (formData.orderType === 'delivery' && !formData.address) {
        alert("Por favor ingresa una dirección para el delivery.");
        return;
    }
    if (formData.orderType === 'reservation' && (!formData.date || !formData.time)) {
        alert("Por favor selecciona fecha y hora para la reserva.");
        return;
    }

    // 1. Generar ID Aleatorio
    const newOrderId = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOrderId(newOrderId);

    // 2. Guardar en LocalStorage (Simular Base de Datos)
    const newOrder = {
        id: newOrderId,
        status: 1, // 1: Confirmado, 2: Preparación, 3: En Camino, 4: Entregado
        timestamp: Date.now(),
        customer: formData,
        items: cart,
        total: cartTotal + (formData.orderType === 'delivery' ? 10 : 0)
    };

    const existingOrders = JSON.parse(localStorage.getItem('panchos_orders') || '[]');
    localStorage.setItem('panchos_orders', JSON.stringify([...existingOrders, newOrder]));

    setStep('success');
  };

  const handleFinish = () => {
    toggleCart(false);
    setTimeout(() => {
        setStep('cart'); 
        clearCart();
        setGeneratedOrderId('');
        setFormData({ name: '', phone: '', address: '', notes: '', orderType: 'delivery', date: '', time: '' });
        navigate('/tracking');
    }, 300);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedOrderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const deliveryCost = formData.orderType === 'delivery' ? 10 : 0;
  const finalTotal = cartTotal + deliveryCost;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm transition-opacity"
        onClick={() => toggleCart(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-brand-cream z-[70] shadow-2xl transform transition-transform duration-300 flex flex-col border-l-4 border-brand-orange">
        
        {/* Header */}
        <div className="bg-brand-brown p-6 flex items-center justify-between text-white shadow-md">
          <div className="flex items-center gap-3">
            {step === 'details' && (
                <button onClick={() => setStep('cart')} className="hover:bg-white/10 p-1 rounded-full mr-2">
                    <ArrowLeft size={20} />
                </button>
            )}
            <ShoppingBag className="text-brand-yellow" />
            <h2 className="font-display text-xl font-bold">
                {step === 'cart' ? 'Tu Pedido' : step === 'details' ? 'Finalizar Compra' : '¡Pedido Exitoso!'}
            </h2>
          </div>
          <button 
            onClick={() => toggleCart(false)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* --- STEP 1: CART LIST --- */}
        {step === 'cart' && (
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-60">
                <ShoppingBag size={64} className="text-brand-brown mb-4" />
                <p className="text-xl font-bold text-brand-brown">Tu carrito está vacío</p>
                <button onClick={() => toggleCart(false)} className="mt-6 text-brand-orange font-bold hover:underline">Volver al Menú</button>
                </div>
            ) : (
                cart.map((item, idx) => {
                    const itemId = item.is_combo ? item.id_combo! : (item.id_producto || item.id!);
                    const isCombo = !!item.is_combo;
                    return (
                        <div key={`${itemId}-${isCombo}-${idx}`} className="flex gap-4 bg-white p-4 rounded-xl shadow-sm border border-brand-orange/10 animate-fade-in">
                            <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                                <img src={item.image} alt={item.nombre} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-brand-brown text-sm leading-tight">{item.nombre}</h3>
                                <p className="text-xs text-gray-500 line-clamp-1">{item.descripcion}</p>
                                <div className="flex items-center justify-between mt-2">
                                    <span className="font-mono font-bold text-brand-orange text-sm">Bs. {item.precio * item.quantity}</span>
                                    <div className="flex items-center bg-gray-100 rounded-lg h-7">
                                        <button onClick={() => updateQuantity(itemId, isCombo, -1)} className="px-2 h-full hover:bg-gray-200 rounded-l-lg text-brand-brown"><Minus size={10} /></button>
                                        <span className="px-2 text-xs font-bold w-6 text-center">{item.quantity}</span>
                                        <button onClick={() => updateQuantity(itemId, isCombo, 1)} className="px-2 h-full hover:bg-gray-200 rounded-r-lg text-brand-brown"><Plus size={10} /></button>
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => removeFromCart(itemId, isCombo)} className="text-gray-400 hover:text-red-500 self-start"><Trash2 size={14} /></button>
                        </div>
                    );
                })
            )}
            </div>
        )}

        {/* --- STEP 2: CHECKOUT FORM --- */}
        {step === 'details' && (
            <div className="flex-1 overflow-y-auto p-6 animate-fade-in">
                <form id="checkout-form" onSubmit={handleConfirmOrder} className="space-y-6">
                    
                    {/* Order Type Selector */}
                    <div className="grid grid-cols-3 gap-2 bg-gray-200 p-1 rounded-lg">
                        <button 
                            type="button"
                            onClick={() => setFormData({...formData, orderType: 'delivery'})}
                            className={`flex flex-col items-center justify-center py-2 rounded-md text-xs font-bold transition-all ${formData.orderType === 'delivery' ? 'bg-white text-brand-orange shadow' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <Truck size={16} className="mb-1" /> Delivery
                        </button>
                        <button 
                            type="button"
                            onClick={() => setFormData({...formData, orderType: 'pickup'})}
                            className={`flex flex-col items-center justify-center py-2 rounded-md text-xs font-bold transition-all ${formData.orderType === 'pickup' ? 'bg-white text-brand-orange shadow' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <Store size={16} className="mb-1" /> Recoger
                        </button>
                        <button 
                            type="button"
                            onClick={() => setFormData({...formData, orderType: 'reservation'})}
                            className={`flex flex-col items-center justify-center py-2 rounded-md text-xs font-bold transition-all ${formData.orderType === 'reservation' ? 'bg-white text-brand-orange shadow' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <Calendar size={16} className="mb-1" /> Reservar
                        </button>
                    </div>

                    {/* Personal Details */}
                    <div className="space-y-3">
                        <h3 className="font-bold text-brand-brown text-sm uppercase flex items-center gap-2"><User size={14}/> Datos Personales</h3>
                        <input 
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Nombre Completo" 
                            className="w-full p-3 rounded-lg border border-gray-300 focus:border-brand-orange outline-none text-sm"
                            required 
                        />
                        <input 
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            type="tel" 
                            placeholder="Teléfono / Celular" 
                            className="w-full p-3 rounded-lg border border-gray-300 focus:border-brand-orange outline-none text-sm"
                            required 
                        />
                    </div>

                    {/* Location (Only for Delivery) */}
                    {formData.orderType === 'delivery' && (
                        <div className="space-y-3 animate-fade-in">
                            <h3 className="font-bold text-brand-brown text-sm uppercase flex items-center gap-2"><MapPin size={14}/> Ubicación de Entrega</h3>
                            <input 
                                name="address"
                                value={formData.address}
                                onChange={handleInputChange}
                                placeholder="Dirección (Calle, #, Zona)" 
                                className="w-full p-3 rounded-lg border border-gray-300 focus:border-brand-orange outline-none text-sm"
                                required
                            />
                            <p className="text-xs text-gray-500 bg-yellow-50 p-2 rounded border border-yellow-100">
                                📍 El delivery tiene un costo fijo de Bs. 10
                            </p>
                        </div>
                    )}

                    {/* Reservation Details (Only for Reservation) */}
                    {formData.orderType === 'reservation' && (
                         <div className="space-y-3 animate-fade-in">
                            <h3 className="font-bold text-brand-brown text-sm uppercase flex items-center gap-2"><Calendar size={14}/> Fecha y Hora</h3>
                            <div className="flex gap-2">
                                <input 
                                    name="date"
                                    type="date"
                                    value={formData.date}
                                    onChange={handleInputChange}
                                    className="w-full p-3 rounded-lg border border-gray-300 focus:border-brand-orange outline-none text-sm"
                                    required
                                />
                                <input 
                                    name="time"
                                    type="time"
                                    value={formData.time}
                                    onChange={handleInputChange}
                                    className="w-full p-3 rounded-lg border border-gray-300 focus:border-brand-orange outline-none text-sm"
                                    required
                                />
                            </div>
                        </div>
                    )}

                    {/* Additional Notes / Toppings */}
                    <div className="space-y-3">
                        <h3 className="font-bold text-brand-brown text-sm uppercase flex items-center gap-2"><FileText size={14}/> Detalles y Toppings</h3>
                        <textarea 
                            name="notes"
                            value={formData.notes}
                            onChange={handleInputChange}
                            placeholder="Ej: Sin cebolla, Extra queso en la Napolitana, Timbre averiado..." 
                            className="w-full p-3 rounded-lg border border-gray-300 focus:border-brand-orange outline-none text-sm min-h-[80px] resize-none"
                        ></textarea>
                        <p className="text-[10px] text-gray-500">
                            * Si deseas toppings extra (aceitunas, morrón, etc.), por favor indícalo aquí. El costo se ajustará al confirmar.
                        </p>
                    </div>
                </form>
            </div>
        )}

        {/* --- STEP 3: SUCCESS --- */}
        {step === 'success' && (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-fade-in">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6 shadow-inner">
                    <Store size={40} />
                </div>
                <h3 className="text-2xl font-display font-bold text-brand-brown mb-2">¡Pedido Recibido!</h3>
                <p className="text-gray-600 mb-6">
                    {formData.orderType === 'reservation' 
                        ? `Tu mesa ha sido reservada para el ${formData.date} a las ${formData.time}.` 
                        : 'Tu orden está siendo procesada en cocina.'}
                </p>

                {/* ID Display */}
                <div className="bg-brand-orange/10 p-4 rounded-xl border border-brand-orange/20 w-full mb-6 relative">
                    <p className="text-xs text-brand-brown uppercase font-bold mb-1">Tu Número de Pedido</p>
                    <div className="flex items-center justify-center gap-2">
                        <span className="text-3xl font-mono font-bold text-brand-orange tracking-widest">{generatedOrderId}</span>
                        <button onClick={copyToClipboard} className="text-gray-400 hover:text-brand-brown transition-colors" title="Copiar ID">
                            {copied ? <Check size={18} className="text-green-500"/> : <Copy size={18} />}
                        </button>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-2">Guarda este número para rastrear tu orden.</p>
                </div>

                <button 
                  onClick={handleFinish}
                  className="w-full bg-brand-brown text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  IR A RASTREAR PEDIDO <ArrowRight size={20} />
                </button>
            </div>
        )}

        {/* Footer Actions */}
        {cart.length > 0 && step !== 'success' && (
          <div className="bg-white p-6 shadow-[0_-5px_20px_rgba(0,0,0,0.1)] z-10">
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-gray-600 text-sm">
                <span>Subtotal Productos</span>
                <span>Bs. {cartTotal}</span>
              </div>
              <div className="flex justify-between text-gray-600 text-sm">
                <span>Costo de Envío / Reserva</span>
                <span>{formData.orderType === 'delivery' ? 'Bs. 10' : 'Gratis'}</span>
              </div>
              <div className="flex justify-between text-2xl font-bold text-brand-brown pt-4 border-t border-dashed">
                <span>Total</span>
                <span>Bs. {finalTotal}</span>
              </div>
            </div>

            {step === 'cart' ? (
                <button 
                  onClick={() => setStep('details')}
                  className="w-full bg-brand-orange text-white py-4 rounded-xl font-bold text-lg hover:bg-brand-red transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
                >
                  PROCEDER AL PAGO <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
            ) : (
                <button 
                  type="submit"
                  form="checkout-form"
                  className="w-full bg-brand-brown text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  CONFIRMAR {formData.orderType === 'reservation' ? 'RESERVA' : 'PEDIDO'}
                </button>
            )}
          </div>
        )}
      </div>
    </>
  );
};