import React from 'react';
import { AdminSidebar } from './AdminSidebar';

export const AdminLayout = ({ activeItem, children }) => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar activeItem={activeItem} />
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
};
