import React, { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { ProductModal } from '../../components/ProductModal';
import { Search, Edit2, Trash2 } from 'lucide-react';

const mockProducts = [
  {
    id: '1',
    team: 'River Plate',
    category: 'Versión Jugador',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    price: 79990,
    image: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=100',
    inStock: true,
  },
  {
    id: '2',
    team: 'Boca Juniors',
    category: 'Remera Titular',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    price: 79990,
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=100',
    inStock: true,
  },
  {
    id: '3',
    team: 'Barracas Central',
    category: 'Remera Suplente',
    sizes: ['M', 'L', 'XL'],
    price: 79990,
    image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=100',
    inStock: true,
  },
  {
    id: '4',
    team: 'Deportivo Riestra',
    category: 'Remera Suplente',
    sizes: ['S', 'M', 'L', 'XL'],
    price: 79990,
    image: 'https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aae?w=100',
    inStock: false,
  },
  {
    id: '5',
    team: 'San Lorenzo',
    category: 'Versión Fan',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    price: 69990,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=100',
    inStock: true,
  },
  {
    id: '6',
    team: 'Huracán',
    category: 'Retro',
    sizes: ['M', 'L', 'XL'],
    price: 89990,
    image: 'https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=100',
    inStock: true,
  },
  {
    id: '7',
    team: 'Vélez Sarsfield',
    category: 'Remera Titular',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    price: 79990,
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=100',
    inStock: true,
  },
  {
    id: '8',
    team: 'Argentinos Juniors',
    category: 'Remera Titular',
    sizes: ['S', 'M', 'L', 'XL'],
    price: 79990,
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=100',
    inStock: true,
  },
];

const teams = [
  'Todos',
  'River Plate',
  'Boca Juniors',
  'Barracas Central',
  'Deportivo Riestra',
  'San Lorenzo',
  'Huracán',
  'Vélez Sarsfield',
  'Argentinos Juniors',
];

const categories = [
  'Todas',
  'Remera Titular',
  'Remera Suplente',
  'Retro',
  'Versión Fan',
  'Versión Jugador',
];

export const AdminProductsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(undefined);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('Todos');
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  const handleAddProduct = () => {
    setSelectedProduct(undefined);
    setIsModalOpen(true);
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleSaveProduct = (product) => {
    console.log('Saving product:', product);
  };

  const handleDeleteProduct = (id) => {
    if (confirm('¿Estás seguro de que querés eliminar este producto?')) {
      console.log('Deleting product:', id);
    }
  };

  const filteredProducts = mockProducts.filter((p) => {
    const matchesSearch =
      searchTerm === '' ||
      p.team.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTeam = selectedTeam === 'Todos' || p.team === selectedTeam;
    const matchesCategory = selectedCategory === 'Todas' || p.category === selectedCategory;
    return matchesSearch && matchesTeam && matchesCategory;
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <AdminLayout activeItem="products">
      <div className="p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Gestión de Productos</h1>
              <p className="text-gray-600 mt-1">Administrá el catálogo completo de camisetas</p>
            </div>
            <button
              onClick={handleAddProduct}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
            >
              <span className="text-xl">+</span>
              Agregar producto
            </button>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar por equipo o categoría..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>

              <select
                value={selectedTeam}
                onChange={(e) => setSelectedTeam(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
              >
                {teams.map((team) => (
                  <option key={team} value={team}>
                    {team}
                  </option>
                ))}
              </select>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Imagen
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Equipo
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Categoría
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Talles disponibles
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Precio
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Stock
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <img
                          src={product.image}
                          alt={product.team}
                          className="w-12 h-12 object-cover rounded border border-gray-200"
                        />
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {product.team}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{product.category}</td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {product.sizes.map((size) => (
                            <span
                              key={size}
                              className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800"
                            >
                              {size}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {formatPrice(product.price)}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            product.inStock
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {product.inStock ? 'Disponible' : 'Sin stock'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditProduct(product)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                            title="Editar"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Eliminar"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No se encontraron productos con esos filtros.
              </div>
            )}
          </div>
        </div>

        <ProductModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          product={selectedProduct}
          onSave={handleSaveProduct}
        />
      </div>
    </AdminLayout>
  );
};
