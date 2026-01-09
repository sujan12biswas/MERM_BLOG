import { createContext, useContext, useState } from 'react';
import socket from '../socket';
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [accessToken, setAccessToken] = useState(() => {
    return localStorage.getItem('accessToken');
  });

  const isAuthenticated = !!accessToken;

  /**
   * Login user and store auth data
   * NORMALIZE USER HERE
   */
  const login = (data) => {
    const backendUser = data.user;

    // NORMALIZED USER OBJECT (IMPORTANT)
    const normalizedUser = {
      id: backendUser._id || backendUser.id, 
      role: backendUser.role,
      name: backendUser.name,
      email: backendUser.email,
      provider: backendUser.provider
    };

    setUser(normalizedUser);
    setAccessToken(data.tokens.accessToken);

    localStorage.setItem('user', JSON.stringify(normalizedUser));
    localStorage.setItem('accessToken', data.tokens.accessToken);
    localStorage.setItem('refreshToken', data.tokens.refreshToken);

    // CONNECT SOCKET
    socket.connect();
    // Join personal room
    socket.emit('join', data.user._id || data.user.id);
  };

  /**
   * Logout user
   */
  const logout = () => {
    socket.disconnect();
    setUser(null);
    setAccessToken(null);

    localStorage.removeItem('user');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
