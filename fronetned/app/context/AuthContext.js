import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import config from '../config';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  console.log('🔐 AuthProvider initializing...');
  
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    console.log('🔍 Checking for existing session...');
    
    const restoreSession = async () => {
      try {
        const storedUser = await AsyncStorage.getItem(config.storage.userData);
        if (storedUser) {
          console.log('👤 Found stored user:', JSON.parse(storedUser));
          setUser(JSON.parse(storedUser));
        } else {
          console.log('📭 No stored user found');
        }
      } catch (error) {
        console.error('💥 Failed to restore session:', error);
      } finally {
        setIsLoading(false);
        console.log('✅ Auth initialization complete');
      }
    };

    restoreSession();
  }, []);

  const login = async (userData) => {
    try {
      await AsyncStorage.setItem(config.storage.userData, JSON.stringify(userData));
      setUser(userData);
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to save session' };
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem(config.storage.userData);
      setUser(null);
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to logout' };
    }
  };

  const isAuthenticated = !!user;

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Add displayName for dev tools
AuthProvider.displayName = 'AuthProvider';
