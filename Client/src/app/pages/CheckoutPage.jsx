import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { CheckoutBreadcrumb } from '../components/CheckoutBreadcrumb';
import { OrderSummary } from '../components/OrderSummary';

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    province: 'Buenos Aires',
    city: '',
    address: '',
    postalCode: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    let filtered = value;
    if (name === 'fullName' || name === 'city') {
      filtered = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]/g, '');
    } else if (name === 'phone') {
      filtered = value.replace(/[^0-9+\s\-()]/g, '');
    } else if (name === 'postalCode') {
      filtered = value.replace(/[^0-9]/g, '');
    } else if (name === 'address') {
      filtered = value.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚüÜñÑ\s,.\-#/°ªº]/g, '');
    }
    setFormData((prev) => ({ ...prev, [name]: filtered }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sessionStorage.setItem('shippingData', JSON.stringify(formData));
    navigate('/pago');
  };

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <CheckoutBreadcrumb currentStep="shipping" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Mobile: Order Summary First */}
          <div className="md:hidden">
            <OrderSummary />
          </div>

          {/* Shipping Form */}
          <div className="md:col-span-7">
            <div className="bg-white">
              <h1 className="text-2xl font-bold mb-6">Datos de envío</h1>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                    placeholder="Juan Pérez"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                      placeholder="juan@ejemplo.com"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                      placeholder="+54 11 1234-5678"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="province" className="block text-sm font-medium text-gray-700 mb-2">
                      Provincia
                    </label>
                    <select
                      id="province"
                      name="province"
                      value={formData.province}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none bg-white"
                      required
                    >
                      <option value="Buenos Aires">Buenos Aires</option>
                      <option value="CABA">CABA</option>
                      <option value="Córdoba">Córdoba</option>
                      <option value="Santa Fe">Santa Fe</option>
                      <option value="Mendoza">Mendoza</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                      Ciudad
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                      placeholder="La Plata"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                    Dirección
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                    placeholder="Calle 50 Nº 1234"
                    required
                  />
                </div>

                <div className="sm:w-1/2">
                  <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 mb-2">
                    Código postal
                  </label>
                  <input
                    type="text"
                    id="postalCode"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                    placeholder="1900"
                    required
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white px-6 py-4 rounded-lg hover:bg-blue-700 transition-colors font-medium text-lg"
                  >
                    Continuar al pago
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Desktop: Order Summary */}
          <div className="hidden md:block md:col-span-5">
            <div className="sticky top-8">
              <OrderSummary />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
