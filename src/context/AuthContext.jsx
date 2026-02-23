// src/context/AuthContext.jsx
import { createContext, useState, useContext, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // FOR TESTING ONLY - set user immediately
  useEffect(() => {
    const testUser = {
      id: 1,
      name: "Test User",
      email: "test@example.com",
      role: "USER" // Change to "ADMIN" to test admin features
    };
    setUser(testUser);
    localStorage.setItem("user", JSON.stringify(testUser));
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  // Simple value object - no loading state to block rendering
  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === "ADMIN"
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};