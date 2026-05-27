import React from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { KPICard } from '../../components/admin/KPICard';
import { DollarSign, ShoppingBag, Package, Users } from 'lucide-react';
import { OrderStatusBadge } from '../../components/OrderStatusBadge';

const recentOrders = [
  {
    id: '1',
    orderNumber: '#00125',
    customer: 'Juan Pérez',
    amount: 159980,
    status: 'delivered',
    date: '20/05/2026',
  },
  {
    id: '2',
    orderNumber: '#00124',
    customer: 'María González',
    amount: 79990,
    status: 'in-transit',
    date: '19/05/2026',
  },
  {
    id: '3',
    orderNumber: '#00123',
    customer: 'Carlos Rodríguez',
    amount: 159980,
    status: 'preparing',
    date: '18/05/2026',
  },
  {
    id: '4',
    orderNumber: '#00122',
    customer: 'Laura Martínez',
    amount: 79990,
    status: 'delivered',
    date: '17/05/2026',
  },
  {
    id: '5',
    orderNumber: '#00121',
    customer: 'Diego Fernández',
    amount: 239970,
    status: 'delivered',
    date: '16/05/2026',
  },
];

const topProducts = [
  {
    id: '1',
    name: 'Camiseta River Plate Titular',
    imageUrl: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=500',
    unitsSold: 45,
  },
  {
    id: '2',
    name: 'Camiseta Boca Juniors Titular',
    imageUrl: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500',
    unitsSold: 38,
  },
  {
    id: '3',
    name: 'Camiseta San Lorenzo Titular',
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=500',
    unitsSold: 32,
  },
  {
    id: '4',
    name: 'Camiseta Huracán Retro',
    imageUrl: 'https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=500',
    unitsSold: 28,
  },
  {
    id: '5',
    name: 'Camiseta Vélez Sarsfield Titular',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500',
    unitsSold: 24,
  },
];

export const AdminDashboardPage = () => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const currentDate = new Date().toLocaleDateString('es-AR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <AdminLayout activeItem="dashboard">
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Panel de Administración</h1>
          <p className="text-gray-600 mt-1 capitalize">{currentDate}</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Total de ventas"
            value="$1.240.000"
            icon={<DollarSign className="h-6 w-6" />}
          />
          <KPICard
            title="Pedidos del mes"
            value="48"
            icon={<ShoppingBag className="h-6 w-6" />}
          />
          <KPICard
            title="Productos activos"
            value="32"
            icon={<Package className="h-6 w-6" />}
          />
          <KPICard
            title="Usuarios registrados"
            value="215"
            icon={<Users className="h-6 w-6" />}
          />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Orders Table */}
          <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Últimos pedidos</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      #Orden
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Cliente
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Monto
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Estado
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Fecha
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {order.orderNumber}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {order.customer}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                        {formatPrice(order.amount)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <OrderStatusBadge status={order.status} />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {order.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Products List */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Productos más vendidos</h2>
            </div>
            <div className="p-4">
              <div className="space-y-4">
                {topProducts.map((product) => (
                  <div key={product.id} className="flex items-center gap-4">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {product.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {product.unitsSold} unidades vendidas
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
