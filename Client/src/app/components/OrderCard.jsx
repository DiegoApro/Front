import React from 'react';
import { OrderStatusBadge } from './OrderStatusBadge';

export const OrderCard = ({
  orderNumber,
  date,
  status,
  itemsSummary,
  total,
  onViewDetail,
}) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-bold">{orderNumber}</h3>
            <OrderStatusBadge status={status} />
          </div>
          <p className="text-sm text-gray-600 mb-3">{date}</p>
          <p className="text-gray-700">{itemsSummary}</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-gray-200">
        <div>
          <p className="text-sm text-gray-600">Total</p>
          <p className="text-xl font-bold text-gray-900">{formatPrice(total)}</p>
        </div>
        <button
          onClick={onViewDetail}
          className="px-6 py-2 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
        >
          Ver detalle
        </button>
      </div>
    </div>
  );
};
