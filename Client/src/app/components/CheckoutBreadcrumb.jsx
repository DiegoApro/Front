import React from 'react';
import { Check } from 'lucide-react';

export const CheckoutBreadcrumb = ({ currentStep }) => {
  const stepOrder = ['cart', 'shipping', 'payment'];
  const currentIndex = stepOrder.indexOf(currentStep);

  const getStepStatus = (stepId) => {
    const stepIndex = stepOrder.indexOf(stepId);
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'current';
    return 'upcoming';
  };

  const steps = [
    { id: 'cart', name: 'Carrito', status: getStepStatus('cart') },
    { id: 'shipping', name: 'Envío', status: getStepStatus('shipping') },
    { id: 'payment', name: 'Pago', status: getStepStatus('payment') },
  ];

  return (
    <nav aria-label="Progress" className="mb-8">
      <ol className="flex items-center justify-center gap-2 sm:gap-4">
        {steps.map((step, stepIdx) => (
          <li key={step.id} className="flex items-center">
            <div className="flex items-center">
              <div className="flex items-center gap-2">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    step.status === 'completed'
                      ? 'bg-blue-600 text-white'
                      : step.status === 'current'
                      ? 'border-2 border-blue-600 bg-white text-blue-600'
                      : 'border-2 border-gray-300 bg-white text-gray-500'
                  }`}
                >
                  {step.status === 'completed' ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <span>{stepIdx + 1}</span>
                  )}
                </div>
                <span
                  className={`hidden sm:block ${
                    step.status === 'current'
                      ? 'font-semibold text-blue-600'
                      : step.status === 'completed'
                      ? 'text-gray-900'
                      : 'text-gray-500'
                  }`}
                >
                  {step.name}
                </span>
              </div>
            </div>
            {stepIdx !== steps.length - 1 && (
              <div
                className={`ml-2 h-0.5 w-12 sm:w-20 ${
                  step.status === 'completed' ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};
