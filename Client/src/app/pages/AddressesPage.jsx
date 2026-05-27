import React, { useState } from 'react';
import { ProfileNavigation } from '../components/ProfileNavigation';
import { Plus, MapPin, Home, Briefcase, Star, Pencil, Trash2, X, CheckCircle } from 'lucide-react';

const initialAddresses = [
  {
    id: '1',
    label: 'Casa',
    type: 'home',
    name: 'Juan Pérez',
    street: 'Av. Corrientes 1234, Piso 3 Dpto B',
    city: 'Buenos Aires',
    province: 'CABA',
    postalCode: '1043',
    phone: '+54 11 1234-5678',
    isDefault: true,
  },
  {
    id: '2',
    label: 'Trabajo',
    type: 'work',
    name: 'Juan Pérez',
    street: 'Av. Santa Fe 980, Oficina 12',
    city: 'Buenos Aires',
    province: 'CABA',
    postalCode: '1059',
    phone: '+54 11 1234-5678',
    isDefault: false,
  },
];

const typeIcons = {
  home: <Home className="h-4 w-4" />,
  work: <Briefcase className="h-4 w-4" />,
  other: <MapPin className="h-4 w-4" />,
};

const emptyForm = {
  label: '',
  type: 'home',
  name: '',
  street: '',
  city: '',
  province: 'Buenos Aires',
  postalCode: '',
  phone: '',
};

export const AddressesPage = () => {
  const [addresses, setAddresses] = useState(initialAddresses);

  // useState: modal abierto
  const [modalOpen, setModalOpen] = useState(false);

  // useState: dirección siendo editada (null = nueva)
  const [editingAddress, setEditingAddress] = useState(null);

  // useState: form del modal
  const [form, setForm] = useState(emptyForm);

  // useState: mensaje de éxito
  const [successMsg, setSuccessMsg] = useState('');

  // useState: confirmación de eliminación
  const [confirmDelete, setConfirmDelete] = useState(null);

  function openNew() {
    setEditingAddress(null);
    setForm(emptyForm);
    setModalOpen(true);
  }

  function openEdit(address) {
    setEditingAddress(address);
    setForm({
      label: address.label,
      type: address.type,
      name: address.name,
      street: address.street,
      city: address.city,
      province: address.province,
      postalCode: address.postalCode,
      phone: address.phone,
    });
    setModalOpen(true);
  }

  function handleFormChange(e) {
    const { name, value } = e.target;
    let filtered = value;
    if (name === 'name' || name === 'city') {
      filtered = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]/g, '');
    } else if (name === 'label') {
      filtered = value.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚüÜñÑ\s]/g, '');
    } else if (name === 'phone') {
      filtered = value.replace(/[^0-9+\s\-()]/g, '');
    } else if (name === 'postalCode') {
      filtered = value.replace(/[^0-9]/g, '');
    } else if (name === 'street') {
      filtered = value.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚüÜñÑ\s,.\-#/°ªº]/g, '');
    }
    setForm((prev) => ({ ...prev, [name]: filtered }));
  }

  function handleSave(e) {
    e.preventDefault();
    if (editingAddress) {
      // Editar existente
      setAddresses((prev) =>
        prev.map((a) => (a.id === editingAddress.id ? { ...a, ...form } : a))
      );
      showSuccess('Dirección actualizada correctamente.');
    } else {
      // Agregar nueva
      const newAddress = {
        ...form,
        id: Date.now().toString(),
        isDefault: addresses.length === 0,
      };
      setAddresses((prev) => [...prev, newAddress]);
      showSuccess('Dirección agregada correctamente.');
    }
    setModalOpen(false);
  }

  function handleDelete(id) {
    setAddresses((prev) => {
      const remaining = prev.filter((a) => a.id !== id);
      // Si se eliminó la predeterminada y quedan otras, la primera pasa a ser predeterminada
      if (prev.find((a) => a.id === id)?.isDefault && remaining.length > 0) {
        remaining[0].isDefault = true;
      }
      return remaining;
    });
    setConfirmDelete(null);
    showSuccess('Dirección eliminada.');
  }

  function setDefault(id) {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === id }))
    );
    showSuccess('Dirección predeterminada actualizada.');
  }

  function showSuccess(msg) {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 3000);
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <ProfileNavigation activeTab="addresses" />

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Direcciones</h1>
          <button
            onClick={openNew}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Agregar dirección
          </button>
        </div>

        {/* Mensaje de éxito */}
        {successMsg && (
          <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6 text-sm">
            <CheckCircle className="h-4 w-4 flex-shrink-0" />
            {successMsg}
          </div>
        )}

        {/* Lista de direcciones */}
        {addresses.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
            <MapPin className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No tenés direcciones guardadas</h3>
            <p className="text-gray-500 mb-6">Agregá una dirección para agilizar tus compras.</p>
            <button
              onClick={openNew}
              className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Agregar primera dirección
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {addresses.map((address) => (
              <div
                key={address.id}
                className={`bg-white rounded-lg border p-5 relative transition-shadow hover:shadow-md ${
                  address.isDefault ? 'border-blue-300 ring-1 ring-blue-300' : 'border-gray-200'
                }`}
              >
                {/* Badge predeterminada */}
                {address.isDefault && (
                  <span className="absolute top-4 right-4 inline-flex items-center gap-1 bg-blue-100 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                    <Star className="h-3 w-3" />
                    Predeterminada
                  </span>
                )}

                {/* Tipo de dirección */}
                <div className="flex items-center gap-2 text-gray-500 mb-3">
                  {typeIcons[address.type]}
                  <span className="text-sm font-medium">{address.label || address.type}</span>
                </div>

                {/* Datos */}
                <div className="space-y-1 mb-4">
                  <p className="font-semibold text-gray-900">{address.name}</p>
                  <p className="text-sm text-gray-600">{address.street}</p>
                  <p className="text-sm text-gray-600">
                    {address.city}, {address.province} · CP {address.postalCode}
                  </p>
                  <p className="text-sm text-gray-500">{address.phone}</p>
                </div>

                {/* Acciones */}
                <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                  {!address.isDefault && (
                    <button
                      onClick={() => setDefault(address.id)}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Usar como predeterminada
                    </button>
                  )}
                  <div className="ml-auto flex gap-2">
                    <button
                      onClick={() => openEdit(address)}
                      className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Editar"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setConfirmDelete(address.id)}
                      className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Eliminar"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal agregar/editar */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                {editingAddress ? 'Editar dirección' : 'Nueva dirección'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="px-6 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Etiqueta</label>
                  <input
                    type="text"
                    name="label"
                    value={form.label}
                    onChange={handleFormChange}
                    placeholder="Casa, Trabajo..."
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Tipo</label>
                  <select
                    name="type"
                    value={form.type}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-sm"
                  >
                    <option value="home">Casa</option>
                    <option value="work">Trabajo</option>
                    <option value="other">Otro</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Nombre del destinatario</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleFormChange}
                  placeholder="Juan García"
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Dirección</label>
                <input
                  type="text"
                  name="street"
                  value={form.street}
                  onChange={handleFormChange}
                  placeholder="Av. Corrientes 1234, Piso 2 Dpto A"
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-sm"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Provincia</label>
                  <select
                    name="province"
                    value={form.province}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-sm"
                  >
                    <option>Buenos Aires</option>
                    <option>CABA</option>
                    <option>Córdoba</option>
                    <option>Santa Fe</option>
                    <option>Mendoza</option>
                    <option>Tucumán</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Ciudad</label>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleFormChange}
                    placeholder="Buenos Aires"
                    required
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Código postal</label>
                  <input
                    type="text"
                    name="postalCode"
                    value={form.postalCode}
                    onChange={handleFormChange}
                    placeholder="1043"
                    required
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Teléfono de contacto</label>
                <input
                  type="text"
                  name="phone"
                  value={form.phone}
                  onChange={handleFormChange}
                  placeholder="+54 11 1234-5678"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-sm"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white px-4 py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-sm"
                >
                  {editingAddress ? 'Guardar cambios' : 'Agregar dirección'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal confirmar eliminación */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full text-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trash2 className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">¿Eliminar dirección?</h3>
            <p className="text-sm text-gray-500 mb-6">Esta acción no se puede deshacer.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleDelete(confirmDelete)}
                className="flex-1 bg-red-600 text-white px-4 py-2.5 rounded-lg hover:bg-red-700 transition-colors font-semibold"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
