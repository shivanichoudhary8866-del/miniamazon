import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(email, password);
    if (success) {
      toast.success('Welcome back!');
      navigate('/'); // Redirect to Home
    } else {
      toast.error('Invalid Credentials! Try user@demo.com / password123');
    }
  };

  return (
    <div className="flex justify-center items-center h-[80vh] bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96 border">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Sign In</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="user@demo.com"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="password123"
            />
          </div>

          <button className="w-full bg-black text-white py-2 rounded-lg font-bold hover:bg-gray-800 transition">
            Sign In
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-gray-500">
          <p>Demo Email: <span className="font-mono text-black">user@demo.com</span></p>
          <p>Demo Password: <span className="font-mono text-black">password123</span></p>
        </div>
      </div>
    </div>
  );
};

export default Login;