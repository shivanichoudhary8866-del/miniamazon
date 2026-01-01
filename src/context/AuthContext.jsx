import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  // 1. Check for existing user when app loads
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('demo-user');
    if (!storedUser) return null;

    const userData = JSON.parse(storedUser);
    
    // If expired, clear it immediately
    if (Date.now() > userData.expiry) {
      localStorage.removeItem('demo-user');
      return null;
    }

    return userData;
  });

  const logout = () => {
    console.log("Logging out...");
    setUser(null);
    localStorage.removeItem('demo-user');
    navigate('/login');
  };

  const login = (email, password) => {
    // 2. CHECK CREDENTIALS
    if (email === 'user@demo.com' && password === 'password123') {
      
      // ✅ 1 HOUR TIMER (60 mins * 60 secs * 1000 ms)
      const expiryTime = Date.now() + 3600000; 

      const userData = { name: 'Demo User', email, expiry: expiryTime };
      
      console.log("Login Success! Saving to LocalStorage:", userData); // Check Console for this!
      
      setUser(userData);
      localStorage.setItem('demo-user', JSON.stringify(userData));
      return true;
    }
    
    console.log("Login Failed: Wrong email or password");
    return false;
  };

  // 3. AUTO-LOGOUT TIMER
  useEffect(() => {
    if (!user) return;

    const timeLeft = user.expiry - Date.now();

    if (timeLeft <= 0) {
      logout();
      return;
    }

    const timer = setTimeout(() => {
      logout();
      alert("Session expired! You have been logged out.");
    }, timeLeft);

    return () => clearTimeout(timer);
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);