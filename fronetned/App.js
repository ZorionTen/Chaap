import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { ServiceProvider } from './app/services/ServiceContext';
import { ExpoRoot } from 'expo-router';
import ErrorBoundary from './app/components/ErrorBoundary';
import './globals.css';

// Enhanced error logging for CLI
if (typeof __DEV__ !== 'undefined' && __DEV__) {
  const originalWarn = console.warn;
  const originalError = console.error;
  
  console.warn = (...args) => {
    if (typeof args[0] === 'string' && args[0].includes('InteractionManager has been deprecated')) {
      return;
    }
    originalWarn('⚠️ WARN:', ...args);
  };
  
  console.error = (...args) => {
    originalError('🚨 ERROR:', ...args);
  };
  
  // Global error handler for CLI
  const defaultErrorHandler = (error, isFatal) => {
    console.error('💥 GLOBAL ERROR:', error.message);
    console.error('Stack:', error.stack);
    console.error('IsFatal:', isFatal);
  };
  
  if (typeof ErrorUtils !== 'undefined') {
    ErrorUtils.setGlobalHandler(defaultErrorHandler);
  }
}

// Must be exported or Fast Refresh won't update the context
export function App() {
  console.log('🚀 App component initializing...');
  
  try {
    const ctx = require.context('./app');
    console.log('📁 Context loaded successfully');
    
    return (
      <ErrorBoundary>
        <ServiceProvider>
          <ExpoRoot context={ctx} />
          <StatusBar style="light" />
        </ServiceProvider>
      </ErrorBoundary>
    );
  } catch (error) {
    console.error('💥 App initialization failed:', error);
    console.error('Stack:', error.stack);
    
    return (
      <View className="flex-1 bg-slate-900 justify-center items-center">
        <Text className="text-red-400 text-xl font-vt323">App Failed to Load</Text>
      </View>
    );
  }
}

// Add displayName for dev tools
App.displayName = 'App';
