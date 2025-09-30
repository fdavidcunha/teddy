import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser deve ser usado dentro de um UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: '',
    isLoggedIn: false
  });

  const login = (userName) => {
    setUser({
      name: userName,
      isLoggedIn: true
    });
  };

  const logout = () => {
    setUser({
      name: '',
      isLoggedIn: false
    });
  };

  const value = {
    user,
    login,
    logout
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};
