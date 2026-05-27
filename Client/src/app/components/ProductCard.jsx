import React, { useState } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { categoryLabels } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import argentinosImage from '../../imports/image-9.png';
import barracasImage from '../../imports/image-10.png';
import bocaImage from '../../imports/image-11.png';
import huracanImage from '../../imports/image-12.png';
import riverImage from '../../imports/image-13.png';
import sanLorenzoImage from '../../imports/image-14.png';
import velezImage from '../../imports/image-15.png';
import allBoysImage from '../../imports/image-1.png';
import atlantaImage from '../../imports/image-2.png';
import ferroImage from '../../imports/image-6.png';
import nuevaChicagoImage from '../../imports/image-7.png';
import defensoresImage from '../../imports/image-8.png';

export const ProductCard = ({ product, onLoginRequired }) => {
  const [selectedSize, setSelectedSize] = useState('');
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      onLoginRequired();
      return;
    }

    if (!selectedSize) {
      alert('Por favor selecciona una talla');
      return;
    }

    addToCart({
      productId: product.id,
      teamId: product.teamId,
      teamName: product.teamName,
      category: categoryLabels[product.category] ?? product.category,
      size: selectedSize,
      price: product.price,
      image: product.imageUrl,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative aspect-square bg-gray-100">
        <img
          src={
            product.id === 'p1' ? argentinosImage :
            product.id === 'p2' ? barracasImage :
            product.id === 'p3' ? bocaImage :
            product.id === 'p4' ? huracanImage :
            product.id === 'p5' ? riverImage :
            product.id === 'p6' ? sanLorenzoImage :
            product.id === 'p7' ? velezImage :
            product.id === 'p8' ? defensoresImage :
            product.id === 'p9' ? nuevaChicagoImage :
            product.id === 'p10' ? ferroImage :
            product.id === 'p11' ? atlantaImage :
            product.id === 'p12' ? allBoysImage :
            product.imageUrl
          }
          alt={`${product.teamName} - ${categoryLabels[product.category] ?? product.type}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded text-xs">
          {product.season}
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg mb-1">{product.teamName}</h3>
        <p className="text-gray-600 text-sm mb-3">{categoryLabels[product.category] ?? product.type}</p>

        <div className="mb-3">
          <label className="block text-sm text-gray-700 mb-2">Talle:</label>
          <div className="flex gap-2 flex-wrap">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-3 py-1 rounded border transition-colors ${
                  selectedSize === size
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-gray-300 hover:border-blue-600'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-blue-600">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
              added
                ? 'bg-green-600 text-white'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {added ? (
              <>
                <Check size={18} />
                Agregado
              </>
            ) : (
              <>
                <ShoppingCart size={18} />
                Agregar
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
