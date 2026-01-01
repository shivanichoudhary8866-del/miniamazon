import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, User } from 'lucide-react'; // Removed LogOut (it's in Account page now)
import useCartStore from '../store/useCartStore';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { cart, searchQuery, setSearchQuery } = useCartStore();
  const { user } = useAuth();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow-md sticky top-0 z-10 gap-4">
      <Link to="/" className="text-2xl font-bold text-blue-600 shrink-0">
        MiniAmazon
      </Link>

      <div className="flex-1 max-w-md relative hidden md:block">
        <input 
          type="text" 
          placeholder="Search products..." 
          className="w-full border rounded-full py-2 px-4 pl-10 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          // ✨ CHANGED: Link directly to Account page
          <Link to="/account" className="flex items-center gap-2 text-gray-700 hover:text-blue-600 font-medium">
             <User size={20} />
             <span className="hidden sm:inline">My Account</span>
          </Link>
        ) : (
          <Link to="/login" className="flex items-center gap-1 text-gray-700 hover:text-blue-600">
            <User size={20} /> Sign In
          </Link>
        )}

        <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-full transition shrink-0">
          <ShoppingCart size={24} className="text-gray-700" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;