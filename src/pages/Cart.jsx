import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowLeft } from 'lucide-react';
import useCartStore from '../store/useCartStore';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useCartStore();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Calculate total price
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (!user) {
      toast.error('Please Sign In to Checkout');
      navigate('/login');
      return;
    }
    // Redirect to the new Payment Page
    navigate('/checkout');
  };

  // 1. Handle Empty Cart
  if (cart.length === 0) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/" className="text-blue-600 hover:underline flex justify-center items-center gap-2">
          <ArrowLeft size={20} /> Go back to shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <h2 className="text-3xl font-bold mb-8">Shopping Cart</h2>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Left Side: Product List */}
        <div className="flex-1 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-4 border p-4 rounded-lg shadow-sm bg-white items-center">
              <img src={item.image} alt={item.title} className="w-20 h-20 object-contain" />
              
              <div className="flex-1">
                <h3 className="font-semibold text-lg truncate w-64">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.category}</p>
                <p className="font-bold text-blue-600 mt-1">₹{item.price.toLocaleString('en-IN')}</p>
              </div>

              <div className="flex items-center gap-4">
                <span className="bg-gray-100 px-3 py-1 rounded-md font-bold">x {item.quantity}</span>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-full transition"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Order Summary */}
        <div className="w-full md:w-80 h-fit bg-gray-50 p-6 rounded-xl border">
          <h3 className="text-xl font-bold mb-4">Order Summary</h3>
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium">₹{totalPrice.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between mb-4">
            <span className="text-gray-600">Shipping</span>
            <span className="text-green-600 font-medium">Free</span>
          </div>
          <div className="border-t my-4"></div>
          <div className="flex justify-between text-xl font-bold mb-6">
            <span>Total</span>
            <span>₹{totalPrice.toLocaleString('en-IN')}</span>
          </div>
          
          {/* Checkout Button */}
          <button 
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition mb-3"
            onClick={handleCheckout}
          >
            Proceed to Checkout
          </button>
          
          <button 
            onClick={clearCart}
            className="w-full text-red-500 text-sm hover:underline mt-2"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;