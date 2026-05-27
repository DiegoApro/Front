import React, { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Search, Eye, ShieldCheck, ShieldOff, X } from 'lucide-react';

const mockUsers = [
  {
    id: '1',
    name: 'Juan Pérez',
    email: 'juan.perez@email.com',
    phone: '+54 11 1234-5678',
    address: 'Av. Corrientes 1234',
    city: 'Buenos Aires',
    province: 'CABA',
    registeredAt: '10/01/2026',
    ordersCount: 5,
    totalSpent: 399950,
    role: 'customer',
    status: 'active',
  },
  {
    id: '2',
    name: 'María González',
    email: 'maria.gonzalez@email.com',
    phone: '+54 11 2345-6789',
    address: 'Calle 50 N° 789',
    city: 'La Plata',
    province: 'Buenos Aires',
    registeredAt: '15/02/2026',
    ordersCount: 3,
    totalSpent: 239970,
    role: 'customer',
    status: 'active',
  },
  {
    id: '3',
    name: 'Carlos Rodríguez',
    email: 'carlos.rodriguez@email.com',
    phone: '+54 11 3456-7890',
    address: 'Av. Libertador 5678',
    city: 'Buenos Aires',
    province: 'CABA',
    registeredAt: '03/03/2026',
    ordersCount: 8,
    totalSpent: 639920,
    role: 'customer',
    status: 'active',
  },
  {
    id: '4',
    name: 'Laura Martínez',
    email: 'laura.martinez@email.com',
    phone: '+54 11 4567-8901',
    address: 'Calle Florida 123',
    city: 'Buenos Aires',
    province: 'CABA',
    registeredAt: '20/03/2026',
    ordersCount: 2,
    totalSpent: 159980,
    role: 'customer',
    status: 'active',
  },
  {
    id: '5',
    name: 'Diego Fernández',
    email: 'diego.fernandez@email.com',
    phone: '+54 11 5678-9012',
    address: 'Av. San Martín 321',
    city: 'Buenos Aires',
    province: 'CABA',
    registeredAt: '05/04/2026',
    ordersCount: 0,
    totalSpent: 0,
    role: 'customer',
    status: 'inactive',
  },
  {
    id: '6',
    name: 'Ana López',
    email: 'ana.lopez@email.com',
    phone: '+54 11 6789-0123',
    address: 'Calle 7 N° 456',
    city: 'La Plata',
    province: 'Buenos Aires',
    registeredAt: '12/04/2026',
    ordersCount: 4,
    totalSpent: 319960,
    role: 'customer',
    status: 'active',
  },
  {
    id: '7',
    name: 'Pablo Sánchez',
    email: 'pablo.sanchez@email.com',
    phone: '+54 11 7890-1234',
    address: 'Av. Rivadavia 9876',
    city: 'Buenos Aires',
    province: 'CABA',
    registeredAt: '18/04/2026',
    ordersCount: 1,
    totalSpent: 79990,
    role: 'customer',
    status: 'active',
  },
  {
    id: '8',
    name: 'Sofía Romero',
    email: 'sofia.romero@email.com',
    phone: '+54 11 8901-2345',
    address: 'Calle Florida 1234',
    city: 'Buenos Aires',
    province: 'CABA',
    registeredAt: '25/04/2026',
    ordersCount: 6,
    totalSpent: 479940,
    role: 'admin',
    status: 'active',
  },
];

const formatPrice = (price) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', minimumFractionDigits: 0 }).format(price);

export const AdminUsersPage = () => {
  const [users, setUsers] = useState(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);

  // Filtrado reactivo usando los estados
  const filtered = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'all' || u.role === selectedRole;
    const matchesStatus = selectedStatus === 'all' || u.status === selectedStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  function toggleRole(id) {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, role: u.role === 'admin' ? 'customer' : 'admin' } : u
      )
    );
    if (selectedUser?.id === id) {
      setSelectedUser((prev) =>
        prev ? { ...prev, role: prev.role === 'admin' ? 'customer' : 'admin' } : null
      );
    }
  }

  function toggleStatus(id) {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u
      )
    );
    if (selectedUser?.id === id) {
      setSelectedUser((prev) =>
        prev ? { ...prev, status: prev.status === 'active' ? 'inactive' : 'active' } : null
      );
    }
  }

  return (
    <AdminLayout activeItem="users">
      <div className="p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Gestión de Usuarios</h1>
            <p className="text-gray-600 mt-1">
              {users.length} usuarios registrados · {users.filter((u) => u.status === 'active').length} activos
            </p>
          </div>

          {/* Filtros */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar por nombre o email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>

              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
              >
                <option value="all">Todos los roles</option>
                <option value="customer">Cliente</option>
                <option value="admin">Administrador</option>
              </select>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
              >
                <option value="all">Todos los estados</option>
                <option value="active">Activo</option>
                <option value="inactive">Inactivo</option>
              </select>
            </div>
          </div>

          {/* Tabla */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Usuario</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Teléfono</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Registro</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Pedidos</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Total gastado</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Rol</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Estado</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filtered.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm flex-shrink-0">
                            {user.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{user.name}</p>
                            <p className="text-xs text-gray-500">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{user.phone}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{user.registeredAt}</td>
                      <td className="px-6 py-4 text-sm text-gray-900 font-medium">{user.ordersCount}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                        {formatPrice(user.totalSpent)}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            user.role === 'admin'
                              ? 'bg-purple-100 text-purple-800'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {user.role === 'admin' ? 'Administrador' : 'Cliente'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            user.status === 'active'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {user.status === 'active' ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => setSelectedUser(user)}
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

            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No se encontraron usuarios con esos filtros.
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Panel lateral de detalle */}
      {selectedUser && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setSelectedUser(null)}
          />
          <div className="fixed top-0 right-0 h-full w-96 bg-white shadow-2xl z-50 flex flex-col">
            {/* Header del drawer */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                  {selectedUser.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <h2 className="font-semibold text-gray-900">{selectedUser.name}</h2>
                  <p className="text-xs text-gray-500">{selectedUser.email}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedUser(null)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Cuerpo del drawer */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Info de contacto */}
              <section>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  Datos de contacto
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Teléfono</span>
                    <span className="text-gray-900 font-medium">{selectedUser.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Ciudad</span>
                    <span className="text-gray-900 font-medium">{selectedUser.city}, {selectedUser.province}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Dirección</span>
                    <span className="text-gray-900 font-medium">{selectedUser.address}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Registrado el</span>
                    <span className="text-gray-900 font-medium">{selectedUser.registeredAt}</span>
                  </div>
                </div>
              </section>

              {/* Estadísticas */}
              <section>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  Actividad
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <p className="text-2xl font-bold text-gray-900">{selectedUser.ordersCount}</p>
                    <p className="text-xs text-gray-500 mt-1">Pedidos</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <p className="text-lg font-bold text-gray-900">{formatPrice(selectedUser.totalSpent)}</p>
                    <p className="text-xs text-gray-500 mt-1">Total gastado</p>
                  </div>
                </div>
              </section>

              {/* Acciones */}
              <section>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  Gestión
                </h3>
                <div className="space-y-3">
                  <button
                    onClick={() => toggleRole(selectedUser.id)}
                    className="w-full flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                  >
                    {selectedUser.role === 'admin' ? (
                      <>
                        <ShieldOff className="h-4 w-4 text-gray-500" />
                        <span className="text-gray-700">Quitar rol de administrador</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="h-4 w-4 text-purple-600" />
                        <span className="text-purple-700 font-medium">Dar rol de administrador</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => toggleStatus(selectedUser.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 border rounded-lg transition-colors text-sm ${
                      selectedUser.status === 'active'
                        ? 'border-red-200 hover:bg-red-50 text-red-600'
                        : 'border-green-200 hover:bg-green-50 text-green-600'
                    }`}
                  >
                    {selectedUser.status === 'active' ? (
                      <span className="font-medium">Desactivar cuenta</span>
                    ) : (
                      <span className="font-medium">Activar cuenta</span>
                    )}
                  </button>
                </div>
              </section>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
};
