import React, { useState } from 'react'; // Removed useEffect
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchProductById } from '../api/storeApi';
import { Loader, ArrowLeft, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import useCartStore from '../store/useCartStore';

const ProductDetails = () => {
  const { id } = useParams();
  const addToCart = useCartStore((state) => state.addToCart);
  
  const [selectedImage, setSelectedImage] = useState(null);

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProductById(id),
  });

  // ❌ REMOVED THE USEEFFECT THAT CAUSED THE ERROR ❌

  if (isLoading) return <div className="h-screen flex justify-center items-center"><Loader className="animate-spin text-blue-500" size={48} /></div>;
  if (isError) return <div className="text-center text-red-500 p-10">Product not found.</div>;

  const priceInRupees = Math.ceil((product.price * 85) / 500) * 500 - 1;

  const productImages = [
    product.image, 
    product.image, 
    product.image, 
  ];

  const handleAddToCart = () => {
    addToCart({ ...product, price: priceInRupees });
    toast.success('Added to Cart!');
  };

  // ✅ LOGIC FIX: If selectedImage is null, use product.image
  const displayImage = selectedImage || product.image;

  return (
    <div className="container mx-auto p-8 max-w-6xl">
      <Link to="/" className="flex items-center gap-2 text-gray-600 mb-8 hover:text-blue-600 transition">
        <ArrowLeft size={20} /> Back to Products
      </Link>

      <div className="flex flex-col md:flex-row gap-10 bg-white p-8 rounded-xl shadow-sm border">
        
        {/* Left: Image Gallery */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <div className="w-full h-[400px] flex justify-center items-center mb-6 border rounded-lg p-4">
            <img 
              src={displayImage} // ✅ Using the variable we calculated above
              alt={product.title} 
              className="max-h-full max-w-full object-contain mix-blend-multiply" 
            />
          </div>

          <div className="flex gap-4">
            {productImages.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(img)}
                className={`border-2 rounded-md p-2 w-20 h-20 flex justify-center items-center transition ${
                  displayImage === img ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <img src={img} alt="Thumbnail" className="max-h-full max-w-full object-contain" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Details */}
        <div className="w-full md:w-1/2 flex flex-col gap-4">
          <span className="text-gray-500 text-sm uppercase tracking-wider">{product.category}</span>
          <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
          
          <div className="flex items-center gap-2 text-yellow-500">
             <Star fill="currentColor" size={20} />
             <span className="font-bold text-black">{product.rating.rate}</span>
             <span className="text-gray-400 text-sm">({product.rating.count} reviews)</span>
          </div>

          <p className="text-gray-600 leading-relaxed">{product.description}</p>
          
          <div className="text-4xl font-bold text-blue-600 mt-4">₹{priceInRupees.toLocaleString('en-IN')}</div>

          <button 
            onClick={handleAddToCart}
            className="mt-6 bg-black text-white py-4 rounded-lg font-bold hover:bg-gray-800 transition active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;