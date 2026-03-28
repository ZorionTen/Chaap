import React, { createContext, useContext } from 'react';
import { utils } from './utils';

// Create the service context
const ServiceContext = createContext();

// Create provider component
export const ServiceProvider = ({ children }) => {
  // Global services can be added here
  const services = {
    utils,
    // Add more services as needed
  };

  return (
    <ServiceContext.Provider value={services}>
      {children}
    </ServiceContext.Provider>
  );
};

// Custom hook for easy access to services
export const useServices = () => {
  const context = useContext(ServiceContext);
  if (!context) {
    throw new Error('useServices must be used within a ServiceProvider');
  }
  return context;
};
