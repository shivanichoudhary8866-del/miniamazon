import React from 'react';
import useCartStore from '../store/useCartStore';
import { Link } from 'react-router-dom';

const Orders = () => {
  const orders = useCartStore((state) => state.orders);

  if (orders.length === 0) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-bold mb-4">No Past Orders</h2>
        <p className="text-gray-500">You haven't bought anything yet!</p>
        <Link to="/" className="text-blue-600 underline mt-4 block">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h2 className="text-3xl font-bold mb-8">My Orders</h2>
      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex justify-between border-b pb-4 mb-4">
              <div>
                <p className="text-sm text-gray-500">Order Date</p>
                <p className="font-bold">{order.date}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Amount</p>
                <p className="font-bold text-green-600">₹{order.total.toLocaleString('en-IN')}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between items-center text-sm">
                  <span className="text-gray-700">{item.title} (x{item.quantity})</span>
                  <span className="font-medium">₹{item.price.toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;