import React, { useState, useEffect } from 'react';
import { ProfileNavigation } from '../components/ProfileNavigation';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, MapPin, Save, CheckCircle } from 'lucide-react';

export const ProfilePage = () => {
  const { user } = useAuth();

  // useState: datos del formulario pre-cargados con datos del usuario
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    province: 'Buenos Aires',
    city: '',
    postalCode: '',
  });

  // useState: indica si el formulario fue modificado
  const [isDirty, setIsDirty] = useState(false);

  // useState: mensaje de éxito al guardar
  const [saved, setSaved] = useState(false);

  // useState: errores de validación
  const [errors, setErrors] = useState({});

  // useEffect: sincroniza el form si cambia el usuario (ej. al hacer login)
  useEffect(() => {
    if (user) {
      setForm((prev) => ({ ...prev, name: user.name, email: user.email }));
    }
  }, [user]);

  function handleChange(e) {
    const { name, value } = e.target;
    let filtered = value;
    if (name === 'name' || name === 'city') {
      filtered = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]/g, '');
    } else if (name === 'phone') {
      filtered = value.replace(/[^0-9+\s\-()]/g, '');
    } else if (name === 'postalCode') {
      filtered = value.replace(/[^0-9]/g, '');
    }
    setForm((prev) => ({ ...prev, [name]: filtered }));
    setIsDirty(true);
    setSaved(false);
    // Limpiar error del campo al escribir
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function validate() {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'El nombre es requerido';
    if (!form.email.trim()) newErrors.email = 'El email es requerido';
    if (form.phone && !/^[\d\s\-+()]+$/.test(form.phone)) {
      newErrors.phone = 'Formato de teléfono inválido';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    // Simula guardado — en el futuro: PUT /api/v1/users/{id}
    setSaved(true);
    setIsDirty(false);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <ProfileNavigation activeTab="profile" />

        <h1 className="text-3xl font-bold mb-8">Mi perfil</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Avatar y resumen */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
              <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-3xl mx-auto mb-4">
                {form.name ? form.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase() : 'U'}
              </div>
              <h2 className="text-lg font-semibold text-gray-900">{form.name || 'Tu nombre'}</h2>
              <p className="text-sm text-gray-500 mt-1">{form.email}</p>

              <div className="mt-6 pt-6 border-t border-gray-100 space-y-3 text-left">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Mail className="h-4 w-4 text-gray-400 flex-shrink-0" />
                  <span className="truncate">{form.email || '—'}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Phone className="h-4 w-4 text-gray-400 flex-shrink-0" />
                  <span>{form.phone || '—'}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <MapPin className="h-4 w-4 text-gray-400 flex-shrink-0" />
                  <span>{form.city ? `${form.city}, ${form.province}` : '—'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-6">
                <User className="h-5 w-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">Datos personales</h2>
              </div>

              {saved && (
                <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6 text-sm">
                  <CheckCircle className="h-4 w-4 flex-shrink-0" />
                  Cambios guardados correctamente.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Nombre */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Juan García"
                      className={`w-full px-4 py-3 border rounded-lg outline-none transition-colors ${
                        errors.name
                          ? 'border-red-400 focus:ring-2 focus:ring-red-200'
                          : 'border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent'
                      }`}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="juan@email.com"
                      className={`w-full px-4 py-3 border rounded-lg outline-none transition-colors ${
                        errors.email
                          ? 'border-red-400 focus:ring-2 focus:ring-red-200'
                          : 'border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                  </div>

                  {/* Teléfono */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Teléfono
                    </label>
                    <input
                      type="text"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+54 11 1234-5678"
                      className={`w-full px-4 py-3 border rounded-lg outline-none transition-colors ${
                        errors.phone
                          ? 'border-red-400 focus:ring-2 focus:ring-red-200'
                          : 'border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent'
                      }`}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
                  </div>
                </div>

                {/* Separador */}
                <div className="border-t border-gray-100 pt-5">
                  <p className="text-sm font-medium text-gray-500 mb-4">Ubicación</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Provincia</label>
                      <select
                        name="province"
                        value={form.province}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                      >
                        <option>Buenos Aires</option>
                        <option>CABA</option>
                        <option>Córdoba</option>
                        <option>Santa Fe</option>
                        <option>Mendoza</option>
                        <option>Tucumán</option>
                        <option>Salta</option>
                        <option>Entre Ríos</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Ciudad</label>
                      <input
                        type="text"
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                        placeholder="Buenos Aires"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Código postal</label>
                      <input
                        type="text"
                        name="postalCode"
                        value={form.postalCode}
                        onChange={handleChange}
                        placeholder="1043"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Botón guardar */}
                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={!isDirty}
                    className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Save className="h-4 w-4" />
                    Guardar cambios
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
