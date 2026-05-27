import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Lock } from 'lucide-react';
import { CheckoutBreadcrumb } from '../components/CheckoutBreadcrumb';
import { OrderSummary } from '../components/OrderSummary';
import { PaymentMethodSelector } from '../components/PaymentMethodSelector';
import { CreditCardForm } from '../components/CreditCardForm';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const paymentMethodLabel = {
  credit: 'Tarjeta de crédito',
  debit: 'Tarjeta de débito',
  transfer: 'Transferencia bancaria',
};

export const PaymentPage = () => {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [selectedMethod, setSelectedMethod] = useState('credit');
  const [status, setStatus] = useState('idle');
  const [orderNumber] = useState(() =>
    Math.floor(100000 + Math.random() * 900000).toString()
  );

  function saveOrder() {
    const shippingData = JSON.parse(sessionStorage.getItem('shippingData') || '{}');
    const today = new Date();
    const date = today.toLocaleDateString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

    const newOrder = {
      id: orderNumber,
      orderNumber: `#${orderNumber}`,
      date,
      status: 'preparing',
      total: totalPrice,
      paymentMethod: paymentMethodLabel[selectedMethod] || selectedMethod,
      items: items.map((item) => ({
        id: item.productId,
        teamName: item.teamName,
        category: item.category,
        size: item.size,
        quantity: item.quantity,
        price: item.price,
        imageUrl: item.image,
      })),
      shippingAddress: {
        name: shippingData.fullName || user?.name || '',
        address: shippingData.address || '',
        city: shippingData.city || '',
        province: shippingData.province || '',
        postalCode: shippingData.postalCode || '',
      },
    };

    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    localStorage.setItem('orders', JSON.stringify([newOrder, ...existingOrders]));
  }

  function triggerPayment() {
    setStatus('processing');
    setTimeout(() => {
      saveOrder();
      clearCart();
      sessionStorage.removeItem('shippingData');
      setStatus('success');
    }, 2200);
  }

  const handlePaymentSubmit = () => triggerPayment();
  const handleConfirmOrder = () => triggerPayment();

  /* ── Pantalla de éxito ─────────────────────────────────────────── */
  if (status === 'success') {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center px-4">
        <style>{`
          @keyframes drawCircle {
            from { stroke-dashoffset: 251.2; }
            to   { stroke-dashoffset: 0; }
          }
          @keyframes drawCheck {
            from { stroke-dashoffset: 70; }
            to   { stroke-dashoffset: 0; }
          }
          @keyframes scaleIn {
            from { transform: scale(0.8); opacity: 0; }
            to   { transform: scale(1);   opacity: 1; }
          }
          @keyframes fadeInUp {
            from { transform: translateY(18px); opacity: 0; }
            to   { transform: translateY(0);    opacity: 1; }
          }
          @keyframes pulse-green {
            0%, 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0.35); }
            50%       { box-shadow: 0 0 0 16px rgba(34,197,94,0); }
          }
        `}</style>

        <div
          className="text-center w-full max-w-md"
          style={{ animation: 'scaleIn 0.45s cubic-bezier(0.34,1.56,0.64,1) forwards' }}
        >
          {/* Círculo + checkmark animado */}
          <div
            className="w-32 h-32 mx-auto mb-8 rounded-full bg-green-50 flex items-center justify-center"
            style={{ animation: 'pulse-green 1.8s ease-out 0.6s 2' }}
          >
            <svg viewBox="0 0 100 100" className="w-24 h-24">
              <circle
                cx="50" cy="50" r="38"
                fill="none"
                stroke="#22c55e"
                strokeWidth="5"
                strokeLinecap="round"
                style={{
                  strokeDasharray: 238.8,
                  strokeDashoffset: 238.8,
                  animation: 'drawCircle 0.65s ease-out forwards',
                }}
              />
              <path
                d="M27 52 L43 68 L73 34"
                fill="none"
                stroke="#22c55e"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  strokeDasharray: 70,
                  strokeDashoffset: 70,
                  animation: 'drawCheck 0.45s ease-out 0.6s forwards',
                }}
              />
            </svg>
          </div>

          {/* Contenido con fade-in escalonado */}
          <div style={{ animation: 'fadeInUp 0.5s ease-out 0.35s both' }}>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">¡Pago confirmado!</h1>
            <p className="text-gray-500 mb-8">Tu pedido fue procesado exitosamente.</p>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-8 text-left">
              <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">
                Número de pedido
              </p>
              <p className="text-3xl font-mono font-bold text-blue-600 mb-4">#{orderNumber}</p>
              <div className="border-t border-gray-200 pt-4 space-y-2 text-sm text-gray-600">
                <p>✉️ Te enviaremos un email con el detalle y número de seguimiento.</p>
                <p>🚚 Tiempo estimado de entrega: <span className="font-medium text-gray-800">3–5 días hábiles</span>.</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => navigate('/pedidos')}
                className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Ver mis pedidos
              </button>
              <button
                onClick={() => navigate('/')}
                className="flex-1 px-6 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors font-medium"
              >
                Seguir comprando
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  /* ── Página normal de pago ─────────────────────────────────────── */
  return (
    <main className="min-h-screen bg-white">
      {/* Overlay de procesando */}
      {status === 'processing' && (
        <div className="fixed inset-0 bg-white/85 backdrop-blur-sm z-50 flex flex-col items-center justify-center gap-5">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
          <p className="text-lg font-semibold text-gray-800">Procesando tu pago...</p>
          <p className="text-sm text-gray-500">No cierres esta ventana</p>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-8">
        <CheckoutBreadcrumb currentStep="payment" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Mobile: Order Summary First */}
          <div className="md:hidden">
            <OrderSummary />
          </div>

          {/* Payment Method Selection */}
          <div className="md:col-span-7">
            <div className="bg-white">
              <h1 className="text-2xl font-bold mb-6">Seleccioná cómo querés pagar</h1>

              <PaymentMethodSelector selected={selectedMethod} onSelect={setSelectedMethod} />

              {(selectedMethod === 'credit' || selectedMethod === 'debit') && (
                <CreditCardForm onSubmit={handlePaymentSubmit} />
              )}

              {selectedMethod === 'transfer' && (
                <div className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
                  <h3 className="font-semibold text-lg mb-4">Datos para transferencia</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Banco:</span>
                      <span className="font-medium">Banco Nación</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Titular:</span>
                      <span className="font-medium">Camisetas BA S.A.</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">CBU:</span>
                      <span className="font-medium font-mono">0110599520000012345678</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Alias:</span>
                      <span className="font-medium">CAMISETAS.BA</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
                    Una vez realizada la transferencia, enviá el comprobante a pagos@camisetasba.com
                  </p>
                </div>
              )}

              {/* Security badge and confirm button */}
              <div className="mt-8 space-y-4">
                {(selectedMethod === 'credit' || selectedMethod === 'debit') ? (
                  <button
                    type="submit"
                    form="credit-card-form"
                    disabled={status === 'processing'}
                    className="w-full bg-blue-600 text-white px-6 py-4 rounded-lg hover:bg-blue-700 transition-colors font-medium text-lg disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    Confirmar pedido
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleConfirmOrder}
                    disabled={status === 'processing'}
                    className="w-full bg-blue-600 text-white px-6 py-4 rounded-lg hover:bg-blue-700 transition-colors font-medium text-lg disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    Confirmar pedido
                  </button>
                )}

                <div className="flex items-center justify-center gap-2 text-gray-600">
                  <Lock className="h-4 w-4" />
                  <span className="text-sm">Tu pago es 100% seguro</span>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop: Order Summary */}
          <div className="hidden md:block md:col-span-5">
            <div className="sticky top-8">
              <OrderSummary />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
