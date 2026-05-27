import React, { useState } from 'react';
import { ProfileNavigation } from '../components/ProfileNavigation';
import { OrderCard } from '../components/OrderCard';
import { OrderDetailModal } from '../components/OrderDetailModal';

const mockOrders = [
  {
    id: '1',
    orderNumber: '#00123',
    date: '15/05/2026',
    status: 'delivered',
    items: [
      {
        id: 'p1',
        teamName: 'River Plate',
        category: 'Remera Titular',
        size: 'M',
        quantity: 2,
        price: 79990,
        imageUrl: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=500',
      },
    ],
    shippingAddress: {
      name: 'Juan Pérez',
      address: 'Av. Corrientes 1234',
      city: 'Buenos Aires',
      province: 'CABA',
      postalCode: '1043',
    },
    paymentMethod: 'Tarjeta de crédito Visa •••• 4321',
    total: 159980,
  },
  {
    id: '2',
    orderNumber: '#00122',
    date: '10/05/2026',
    status: 'in-transit',
    items: [
      {
        id: 'p2',
        teamName: 'Boca Juniors',
        category: 'Remera Titular',
        size: 'L',
        quantity: 1,
        price: 79990,
        imageUrl: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500',
      },
      {
        id: 'p3',
        teamName: 'San Lorenzo',
        category: 'Versión Fan',
        size: 'M',
        quantity: 1,
        price: 79990,
        imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=500',
      },
    ],
    shippingAddress: {
      name: 'María González',
      address: 'Calle 50 N° 789',
      city: 'La Plata',
      province: 'Buenos Aires',
      postalCode: '1900',
    },
    paymentMethod: 'Transferencia bancaria',
    total: 159980,
  },
  {
    id: '3',
    orderNumber: '#00121',
    date: '05/05/2026',
    status: 'preparing',
    items: [
      {
        id: 'p4',
        teamName: 'Vélez Sarsfield',
        category: 'Remera Titular',
        size: 'XL',
        quantity: 1,
        price: 79990,
        imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500',
      },
    ],
    shippingAddress: {
      name: 'Carlos Rodríguez',
      address: 'Av. Rivadavia 5678',
      city: 'Buenos Aires',
      province: 'CABA',
      postalCode: '1406',
    },
    paymentMethod: 'Tarjeta de débito Mastercard •••• 8765',
    total: 79990,
  },
];

export const OrdersPage = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);

  const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
  const allOrders = [...savedOrders, ...mockOrders];

  const getItemsSummary = (items) => {
    if (items.length === 1) {
      const item = items[0];
      return `${item.quantity}x Camiseta ${item.teamName} ${item.category} - Talle ${item.size}`;
    }
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    return `${totalItems} productos`;
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <ProfileNavigation activeTab="orders" />

        <h1 className="text-3xl font-bold mb-8">Mis pedidos</h1>

        <div className="space-y-4">
          {allOrders.map((order) => (
            <OrderCard
              key={order.id}
              orderNumber={order.orderNumber}
              date={order.date}
              status={order.status}
              itemsSummary={getItemsSummary(order.items)}
              total={order.total}
              onViewDetail={() => setSelectedOrder(order)}
            />
          ))}
        </div>

        {allOrders.length === 0 && (
          <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-500 mb-4">No tenés pedidos todavía</p>
          </div>
        )}
      </div>

      {selectedOrder && (
        <OrderDetailModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
      )}
    </main>
  );
};
