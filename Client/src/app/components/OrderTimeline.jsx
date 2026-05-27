import React from 'react';
import { Check, Package, Truck, Home } from 'lucide-react';

export const OrderTimeline = ({ status, orderDate }) => {
  const getStepStatus = (stepId) => {
    const steps = ['confirmed', 'preparing', 'in-transit', 'delivered'];
    const currentIndex = steps.indexOf(status);
    const stepIndex = steps.indexOf(stepId);

    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'current';
    return 'upcoming';
  };

  const timelineSteps = [
    {
      id: 'confirmed',
      label: 'Pedido confirmado',
      date: orderDate,
      icon: <Check className="h-5 w-5" />,
    },
    {
      id: 'preparing',
      label: 'En preparación',
      date: undefined,
      icon: <Package className="h-5 w-5" />,
    },
    {
      id: 'in-transit',
      label: 'En camino',
      date: undefined,
      icon: <Truck className="h-5 w-5" />,
    },
    {
      id: 'delivered',
      label: 'Entregado',
      date: undefined,
      icon: <Home className="h-5 w-5" />,
    },
  ];

  return (
    <div className="space-y-6">
      {timelineSteps.map((step, index) => {
        const stepStatus = getStepStatus(step.id);
        const isLast = index === timelineSteps.length - 1;

        return (
          <div key={step.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full ${
                  stepStatus === 'completed'
                    ? 'bg-green-600 text-white'
                    : stepStatus === 'current'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {step.icon}
              </div>
              {!isLast && (
                <div
                  className={`w-0.5 h-16 mt-2 ${
                    stepStatus === 'completed' ? 'bg-green-600' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
            <div className="flex-1 pt-2">
              <p
                className={`font-semibold ${
                  stepStatus === 'current'
                    ? 'text-blue-600'
                    : stepStatus === 'completed'
                    ? 'text-gray-900'
                    : 'text-gray-500'
                }`}
              >
                {step.label}
              </p>
              {step.date && (
                <p className="text-sm text-gray-600 mt-1">{step.date}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
