import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// 👇 THIS IMPORT WAS MISSING
import { AuthProvider } from './context/AuthContext';

import Navbar from './components/Navbar';
import Home from './pages/Home'; 
import Cart from './pages/Cart'; 
import ProductDetails from './pages/ProductDetails'; 
import Login from './pages/Login';
import Account from './pages/Account';
import Checkout from './pages/Checkout'; 

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50">
        <Toaster position="bottom-center" toastOptions={{ duration: 2000 }} />
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/account" element={<Account />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/checkout" element={<Checkout />} /> 
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App;