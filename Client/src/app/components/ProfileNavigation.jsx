import React from 'react';
import { useNavigate } from 'react-router';

export const ProfileNavigation = ({ activeTab }) => {
  const navigate = useNavigate();

  const tabs = [
    { id: 'profile', label: 'Mi perfil', path: '/perfil' },
    { id: 'orders', label: 'Mis pedidos', path: '/pedidos' },
    { id: 'addresses', label: 'Direcciones', path: '/direcciones' },
  ];

  return (
    <nav className="border-b border-gray-200 mb-8">
      <div className="flex gap-8 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => navigate(tab.path)}
            className={`pb-4 px-1 border-b-2 whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? 'border-blue-600 text-blue-600 font-semibold'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
};
