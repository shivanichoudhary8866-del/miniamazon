import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom'; // 1. Import Navigate
import { CreditCard, MapPin, CheckCircle } from 'lucide-react'; 
import useCartStore from '../store/useCartStore';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { cart, checkout } = useCartStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Calculate Total Price
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // 2. FIX: Use <Navigate> component to redirect safely
  if (cart.length === 0) {
    return <Navigate to="/" />;
  }

  const handlePayment = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate Payment
    setTimeout(() => {
      setLoading(false);
      
      // Safety Check: Ensure checkout function exists
      if (typeof checkout === 'function') {
        checkout(); 
        toast.success('Payment Successful!');
        navigate('/account');
      } else {
        toast.error('System Error: Checkout function missing');
        console.error("Checkout function not found in useCartStore!");
      }
    }, 2000);
  };

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* LEFT SIDE: Payment Form */}
        <form onSubmit={handlePayment} className="flex-1 space-y-6">
          
          {/* Address Section */}
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <MapPin className="text-blue-600" /> Shipping Address
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input required type="text" placeholder="Full Name" className="border p-2 rounded" />
              <input required type="text" placeholder="Phone Number" className="border p-2 rounded" />
              <input required type="text" placeholder="Address Line 1" className="border p-2 rounded col-span-2" />
              <input required type="text" placeholder="City" className="border p-2 rounded" />
              <input required type="text" placeholder="Zip Code" className="border p-2 rounded" />
            </div>
          </div>

          {/* Payment Section */}
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <CreditCard className="text-blue-600" /> Payment Details
            </h2>
            <div className="space-y-4">
              <input required type="text" placeholder="Card Number" className="border p-2 rounded w-full" maxLength="19" defaultValue="4242 4242 4242 4242" />
              <div className="grid grid-cols-2 gap-4">
                <input required type="text" placeholder="MM/YY" className="border p-2 rounded" maxLength="5" />
                <input required type="password" placeholder="CVV" className="border p-2 rounded" maxLength="3" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
              <CheckCircle size={12} className="text-green-500" /> Secure SSL Encryption (Simulated)
            </p>
          </div>

          <button 
            disabled={loading}
            className="w-full bg-black text-white py-4 rounded-lg font-bold text-lg hover:bg-gray-800 transition flex justify-center items-center gap-2"
          >
            {loading ? 'Processing Payment...' : `Pay ₹${totalPrice.toLocaleString('en-IN')}`}
          </button>
        </form>

        {/* RIGHT SIDE: Order Summary */}
        <div className="w-full md:w-80 h-fit bg-gray-50 p-6 rounded-xl border">
          <h3 className="text-xl font-bold mb-4">Order Summary</h3>
          <div className="space-y-2 mb-4">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="truncate w-40">{item.title} (x{item.quantity})</span>
                <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
          <div className="border-t my-4"></div>
          <div className="flex justify-between text-xl font-bold">
            <span>Total</span>
            <span>₹{totalPrice.toLocaleString('en-IN')}</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;