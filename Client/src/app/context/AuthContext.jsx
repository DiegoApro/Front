import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(undefined);

const DEFAULT_ADMIN = {
  id: 'admin-001',
  name: 'Administrador',
  email: 'admin@camisetas.com',
  password: 'admin123',
  role: 'admin',
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Siempre sobreescribe el admin para garantizar que tenga role: 'admin'
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const adminIndex = users.findIndex((u) => u.email === DEFAULT_ADMIN.email);
    if (adminIndex === -1) {
      users.push(DEFAULT_ADMIN);
    } else {
      users[adminIndex] = DEFAULT_ADMIN;
    }
    localStorage.setItem('users', JSON.stringify(users));

    // Restaura la sesión activa y corrige el role si es el admin
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      if (parsedUser.email === DEFAULT_ADMIN.email) {
        parsedUser.role = 'admin';
        localStorage.setItem('user', JSON.stringify(parsedUser));
      }
      setUser(parsedUser);
    }
  }, []);

  // Devuelve el usuario logueado (sin contraseña) o null si falla
  const login = async (email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find((u) => u.email === email && u.password === password);

    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      return userWithoutPassword;
    }
    return null;
  };

  const signup = async (email, password, name) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    if (users.some((u) => u.email === email)) {
      return false;
    }

    const newUser = {
      id: Date.now().toString(),
      email,
      password,
      name,
      role: 'user',
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    localStorage.setItem('user', JSON.stringify(userWithoutPassword));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
