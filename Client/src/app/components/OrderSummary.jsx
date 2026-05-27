import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const OrderSummary = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { items, totalPrice } = useCart();

  const shipping = 0;
  const total = totalPrice + shipping;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="bg-gray-50 rounded-lg border border-gray-200 p-6">
      <div
        className="flex items-center justify-between cursor-pointer md:cursor-default"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h2 className="text-xl font-semibold">Resumen del pedido</h2>
        <button className="md:hidden">
          {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </button>
      </div>

      <div className={`${isExpanded ? 'block' : 'hidden'} md:block mt-6 space-y-4`}>
        {items.map((item) => (
          <div key={`${item.productId}-${item.size}`} className="flex justify-between gap-4 pb-4 border-b border-gray-200">
            <div className="flex-1">
              <p className="font-medium text-gray-900">{item.teamName}</p>
              <p className="text-sm text-gray-600">{item.category}</p>
              <p className="text-sm text-gray-600">
                Talle: {item.size} · Cantidad: {item.quantity}
              </p>
            </div>
            <div className="text-right">
              <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
            </div>
          </div>
        ))}

        <div className="space-y-2 pt-2">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Envío</span>
            <span className="text-green-600 font-medium">Gratis</span>
          </div>
          <div className="border-t border-gray-300 pt-3 mt-3">
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
