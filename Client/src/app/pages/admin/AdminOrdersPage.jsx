import React, { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { OrderDrawer } from '../../components/OrderDrawer';
import { Search, Eye } from 'lucide-react';

const mockOrders = [
  {
    id: '1',
    orderNumber: '#00128',
    customer: {
      name: 'Juan Pérez',
      email: 'juan.perez@email.com',
      phone: '+54 11 1234-5678',
    },
    productsCount: 2,
    total: 159980,
    date: '26/05/2026',
    status: 'preparing',
    shippingAddress: {
      street: 'Av. Corrientes 1234',
      city: 'Buenos Aires',
      province: 'CABA',
      postalCode: '1043',
    },
    items: [
      {
        id: '1',
        teamName: 'River Plate',
        category: 'Versión Jugador',
        size: 'L',
        quantity: 1,
        price: 79990,
        image: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=100',
      },
      {
        id: '2',
        teamName: 'Boca Juniors',
        category: 'Remera Titular',
        size: 'M',
        quantity: 1,
        price: 79990,
        image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=100',
      },
    ],
    paymentMethod: 'Tarjeta de crédito - Visa ****1234',
  },
  {
    id: '2',
    orderNumber: '#00127',
    customer: {
      name: 'María González',
      email: 'maria.gonzalez@email.com',
      phone: '+54 11 2345-6789',
    },
    productsCount: 1,
    total: 79990,
    date: '25/05/2026',
    status: 'in-transit',
    shippingAddress: {
      street: 'Calle Falsa 123',
      city: 'La Plata',
      province: 'Buenos Aires',
      postalCode: '1900',
    },
    items: [
      {
        id: '1',
        teamName: 'San Lorenzo',
        category: 'Versión Fan',
        size: 'XL',
        quantity: 1,
        price: 79990,
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=100',
      },
    ],
    paymentMethod: 'Transferencia bancaria',
  },
  {
    id: '3',
    orderNumber: '#00126',
    customer: {
      name: 'Carlos Rodríguez',
      email: 'carlos.rodriguez@email.com',
      phone: '+54 11 3456-7890',
    },
    productsCount: 3,
    total: 239970,
    date: '24/05/2026',
    status: 'delivered',
    shippingAddress: {
      street: 'Av. Libertador 5678',
      city: 'Buenos Aires',
      province: 'CABA',
      postalCode: '1428',
    },
    items: [
      {
        id: '1',
        teamName: 'Vélez Sarsfield',
        category: 'Remera Titular',
        size: 'L',
        quantity: 3,
        price: 79990,
        image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=100',
      },
    ],
    paymentMethod: 'Tarjeta de débito - Mastercard ****5678',
  },
  {
    id: '4',
    orderNumber: '#00125',
    customer: {
      name: 'Laura Martínez',
      email: 'laura.martinez@email.com',
      phone: '+54 11 4567-8901',
    },
    productsCount: 1,
    total: 89990,
    date: '23/05/2026',
    status: 'delivered',
    shippingAddress: {
      street: 'Calle 50 N° 789',
      city: 'La Plata',
      province: 'Buenos Aires',
      postalCode: '1900',
    },
    items: [
      {
        id: '1',
        teamName: 'Huracán',
        category: 'Retro',
        size: 'M',
        quantity: 1,
        price: 89990,
        image: 'https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=100',
      },
    ],
    paymentMethod: 'Tarjeta de crédito - Visa ****9012',
  },
  {
    id: '5',
    orderNumber: '#00124',
    customer: {
      name: 'Diego Fernández',
      email: 'diego.fernandez@email.com',
      phone: '+54 11 5678-9012',
    },
    productsCount: 2,
    total: 159980,
    date: '22/05/2026',
    status: 'cancelled',
    shippingAddress: {
      street: 'Av. San Martín 321',
      city: 'Buenos Aires',
      province: 'CABA',
      postalCode: '1004',
    },
    items: [
      {
        id: '1',
        teamName: 'Argentinos Juniors',
        category: 'Remera Titular',
        size: 'L',
        quantity: 2,
        price: 79990,
        image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=100',
      },
    ],
    paymentMethod: 'Tarjeta de crédito - American Express ****3456',
  },
  {
    id: '6',
    orderNumber: '#00123',
    customer: {
      name: 'Ana López',
      email: 'ana.lopez@email.com',
      phone: '+54 11 6789-0123',
    },
    productsCount: 1,
    total: 79990,
    date: '21/05/2026',
    status: 'in-transit',
    shippingAddress: {
      street: 'Calle 7 N° 456',
      city: 'La Plata',
      province: 'Buenos Aires',
      postalCode: '1900',
    },
    items: [
      {
        id: '1',
        teamName: 'Barracas Central',
        category: 'Remera Suplente',
        size: 'M',
        quantity: 1,
        price: 79990,
        image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=100',
      },
    ],
    paymentMethod: 'Transferencia bancaria',
  },
  {
    id: '7',
    orderNumber: '#00122',
    customer: {
      name: 'Pablo Sánchez',
      email: 'pablo.sanchez@email.com',
      phone: '+54 11 7890-1234',
    },
    productsCount: 1,
    total: 79990,
    date: '20/05/2026',
    status: 'preparing',
    shippingAddress: {
      street: 'Av. Rivadavia 9876',
      city: 'Buenos Aires',
      province: 'CABA',
      postalCode: '1406',
    },
    items: [
      {
        id: '1',
        teamName: 'Deportivo Riestra',
        category: 'Remera Suplente',
        size: 'XL',
        quantity: 1,
        price: 79990,
        image: 'https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aae?w=100',
      },
    ],
    paymentMethod: 'Tarjeta de débito - Visa ****7890',
  },
  {
    id: '8',
    orderNumber: '#00121',
    customer: {
      name: 'Sofía Romero',
      email: 'sofia.romero@email.com',
      phone: '+54 11 8901-2345',
    },
    productsCount: 2,
    total: 159980,
    date: '19/05/2026',
    status: 'delivered',
    shippingAddress: {
      street: 'Calle Florida 1234',
      city: 'Buenos Aires',
      province: 'CABA',
      postalCode: '1005',
    },
    items: [
      {
        id: '1',
        teamName: 'River Plate',
        category: 'Versión Jugador',
        size: 'M',
        quantity: 1,
        price: 79990,
        image: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=100',
      },
      {
        id: '2',
        teamName: 'Boca Juniors',
        category: 'Remera Titular',
        size: 'L',
        quantity: 1,
        price: 79990,
        image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=100',
      },
    ],
    paymentMethod: 'Tarjeta de crédito - Mastercard ****4567',
  },
];

const statusConfig = {
  preparing: { label: 'En preparación', color: 'bg-blue-100 text-blue-800' },
  'in-transit': { label: 'En camino', color: 'bg-yellow-100 text-yellow-800' },
  delivered: { label: 'Entregado', color: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Cancelado', color: 'bg-red-100 text-red-800' },
};

export const AdminOrdersPage = () => {
  const [orders, setOrders] = useState(mockOrders);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
const [selectedOrder, setSelectedOrder] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setIsDrawerOpen(true);
  };

  const handleUpdateStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    setSelectedOrder((prev) => (prev?.id === orderId ? { ...prev, status: newStatus } : prev));
  };

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      searchTerm === '' ||
      o.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customer.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || o.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <AdminLayout activeItem="orders">
      <div className="p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Gestión de Pedidos</h1>
            <p className="text-gray-600 mt-1">Administrá y seguí el estado de todos los pedidos</p>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar por número de orden o cliente..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
              >
                <option value="all">Todos los estados</option>
                <option value="preparing">En preparación</option>
                <option value="in-transit">En camino</option>
                <option value="delivered">Entregado</option>
                <option value="cancelled">Cancelado</option>
              </select>

            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      #Orden
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Cliente
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Productos
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Total
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Fecha
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Estado
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {order.orderNumber}
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{order.customer.name}</p>
                          <p className="text-xs text-gray-600">{order.customer.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {order.productsCount} {order.productsCount === 1 ? 'producto' : 'productos'}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                        {formatPrice(order.total)}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.date}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            statusConfig[order.status].color
                          }`}
                        >
                          {statusConfig[order.status].label}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleViewOrder(order)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          title="Ver detalle"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredOrders.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No se encontraron pedidos con esos filtros.
              </div>
            )}
          </div>
        </div>
      </div>

      <OrderDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        order={selectedOrder}
        onUpdateStatus={handleUpdateStatus}
      />
    </AdminLayout>
  );
};
