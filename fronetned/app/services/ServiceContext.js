import React, { createContext, useContext } from 'react';
import { utils } from './utils';

// Create the service context
const ServiceContext = createContext();

// Create provider component
export const ServiceProvider = ({ children }) => {
  console.log('🔧 ServiceProvider initializing...');
  
  try {
    // Global services can be added here
    const services = {
      utils,
      // Add more services as needed
    };
    
    console.log('✅ Services loaded successfully:', Object.keys(services));

    return (
      <ServiceContext.Provider value={services}>
        {children}
      </ServiceContext.Provider>
    );
  } catch (error) {
    console.error('💥 ServiceProvider failed:', error);
    console.error('Stack:', error.stack);
    throw error;
  }
};

// Custom hook for easy access to services
export const useServices = () => {
  const context = useContext(ServiceContext);
  if (!context) {
    throw new Error('useServices must be used within a ServiceProvider');
  }
  return context;
};

// Add displayName for dev tools
ServiceProvider.displayName = 'ServiceProvider';
