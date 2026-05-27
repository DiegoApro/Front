import React from 'react';
import { CreditCard, Landmark, Check } from 'lucide-react';

export const PaymentMethodSelector = ({
  selected,
  onSelect,
}) => {
  const options = [
    {
      id: 'credit',
      icon: <CreditCard className="h-6 w-6" />,
      title: 'Tarjeta de crédito',
      subtitle: 'Visa, Mastercard, American Express',
    },
    {
      id: 'debit',
      icon: <CreditCard className="h-6 w-6" />,
      title: 'Tarjeta de débito',
    },
    {
      id: 'transfer',
      icon: <Landmark className="h-6 w-6" />,
      title: 'Transferencia bancaria',
      subtitle: 'Acreditación en 24-48hs',
    },
  ];

  return (
    <div className="space-y-3">
      {options.map((option) => (
        <button
          key={option.id}
          onClick={() => onSelect(option.id)}
          className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-all ${
            selected === option.id
              ? 'border-blue-600 bg-blue-50'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <div
            className={`flex-shrink-0 ${
              selected === option.id ? 'text-blue-600' : 'text-gray-600'
            }`}
          >
            {option.icon}
          </div>
          <div className="flex-1 text-left">
            <p className={`font-medium ${selected === option.id ? 'text-blue-900' : 'text-gray-900'}`}>
              {option.title}
            </p>
            {option.subtitle && (
              <p className="text-sm text-gray-600 mt-0.5">{option.subtitle}</p>
            )}
          </div>
          <div className="flex-shrink-0">
            <div
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                selected === option.id
                  ? 'border-blue-600 bg-blue-600'
                  : 'border-gray-300 bg-white'
              }`}
            >
              {selected === option.id && <Check className="h-4 w-4 text-white" />}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
};
