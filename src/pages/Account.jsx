import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Package, User as UserIcon } from 'lucide-react';
import useCartStore from '../store/useCartStore';
import { useAuth } from '../context/AuthContext';

const Account = () => {
  const { user, logout } = useAuth();
  const orders = useCartStore((state) => state.orders);
  const navigate = useNavigate();

  // If not logged in, kick them out
  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">My Account</h1>

      {/* 1. User Profile Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-blue-100 p-4 rounded-full text-blue-600">
            <UserIcon size={32} />
          </div>
          <div>
            <h2 className="text-xl font-bold">{user.name}</h2>
            <p className="text-gray-500">{user.email}</p>
          </div>
        </div>
        
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-500 border border-red-200 px-4 py-2 rounded-lg hover:bg-red-50 transition"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>

      {/* 2. Order History Section */}
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <Package className="text-blue-600" /> Past Orders
      </h2>

      {orders.length === 0 ? (
        <div className="text-center p-10 bg-gray-50 rounded-xl border border-dashed">
          <p className="text-gray-500">No orders placed yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex justify-between border-b pb-4 mb-4">
                <div>
                  <p className="text-sm text-gray-500">Order Date</p>
                  <p className="font-bold">{order.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Total Amount</p>
                  <p className="font-bold text-green-600 text-lg">₹{order.total.toLocaleString('en-IN')}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-3">
                      <span className="bg-gray-100 px-2 py-1 rounded text-xs font-bold text-gray-600">x{item.quantity}</span>
                      <span className="text-gray-700">{item.title}</span>
                    </div>
                    <span className="font-medium text-gray-900">₹{item.price.toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Account;