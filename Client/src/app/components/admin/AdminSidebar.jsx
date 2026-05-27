import React from 'react';
import { useNavigate } from 'react-router';
import { LayoutDashboard, Package, ShoppingBag, Users } from 'lucide-react';

export const AdminSidebar = ({ activeItem }) => {
  const navigate = useNavigate();

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard className="h-5 w-5" />,
      path: '/admin',
    },
    {
      id: 'products',
      label: 'Productos',
      icon: <Package className="h-5 w-5" />,
      path: '/admin/productos',
    },
    {
      id: 'orders',
      label: 'Pedidos',
      icon: <ShoppingBag className="h-5 w-5" />,
      path: '/admin/pedidos',
    },
    {
      id: 'users',
      label: 'Usuarios',
      icon: <Users className="h-5 w-5" />,
      path: '/admin/usuarios',
    },
  ];

  return (
    <aside className="w-60 bg-slate-800 min-h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-slate-700">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            ⚽
          </div>
          <div className="text-left">
            <h1 className="text-white font-bold text-sm">Camisetas BA</h1>
            <p className="text-slate-400 text-xs">Admin</p>
          </div>
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  activeItem === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Admin User Info */}
      <div className="p-4 border-t border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
            AD
          </div>
          <div>
            <p className="text-white text-sm font-medium">Admin User</p>
            <p className="text-slate-400 text-xs">admin@camisetasba.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
