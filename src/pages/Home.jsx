import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom'; 
import { fetchProducts } from '../api/storeApi';
import { Loader } from 'lucide-react';
import toast from 'react-hot-toast'; // 1. Import toast
import useCartStore from '../store/useCartStore';

const Home = () => {
  const { data: products, isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });

  // 2. Get searchQuery from store
  const { addToCart, searchQuery } = useCartStore();
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ["All", "men's clothing", "jewelery", "electronics", "women's clothing"];

  if (isLoading) return <div className="flex justify-center h-screen items-center"><Loader className="animate-spin text-blue-500" size={48} /></div>;
  if (isError) return <div className="text-center text-red-500 p-10">Failed to load products.</div>;

  // 3. ✨ NEW FILTER LOGIC (Category + Search) ✨
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // 4. Function to handle Add + Toast
  const handleAddToCart = (e, product, price) => {
    e.preventDefault();
    addToCart({ ...product, price });
    toast.success('Added to Cart!'); // Pop up message
  };

  return (
    <div className="p-8 container mx-auto">
      
      {/* Category Buttons */}
      <div className="flex flex-wrap gap-4 mb-8 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full capitalize border transition ${
              selectedCategory === cat 
              ? 'bg-black text-white border-black' 
              : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <h2 className="text-3xl font-bold mb-6 capitalize">{selectedCategory} Products</h2>
      
      {/* Empty State check */}
      {filteredProducts.length === 0 && (
        <div className="text-center text-gray-500 mt-10 text-xl">
          No products found matching "{searchQuery}"
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => {
          const priceInRupees = Math.ceil((product.price * 85) / 500) * 500 - 1;

          return (
            <div key={product.id} className="border rounded-lg p-4 shadow-sm hover:shadow-md transition flex flex-col bg-white">
              
              <Link to={`/product/${product.id}`} className="cursor-pointer">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="h-48 w-full object-contain mb-4 hover:scale-105 transition"
                />
                <h3 className="font-semibold text-lg truncate hover:text-blue-600">{product.title}</h3>
              </Link>
              
              <p className="text-gray-500 text-sm capitalize mb-2">{product.category}</p>
              
              <div className="mt-auto flex justify-between items-center">
                <span className="font-bold text-xl">₹{priceInRupees.toLocaleString('en-IN')}</span>
                
                {/* 5. Use the new handler */}
                <button 
                  onClick={(e) => handleAddToCart(e, product, priceInRupees)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 active:scale-95 transition"
                >
                  Add
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Home;