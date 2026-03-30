import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { ServiceProvider } from './app/services/ServiceContext';
import { ExpoRoot } from 'expo-router';
import DebugConsole from './app/components/DebugConsole';
import './globals.css';

// Suppress InteractionManager deprecation warning from react-navigation
if (typeof __DEV__ !== 'undefined' && __DEV__) {
  const originalWarn = console.warn;
  const originalError = console.error;
  
  console.warn = (...args) => {
    if (typeof args[0] === 'string' && args[0].includes('InteractionManager has been deprecated')) {
      return;
    }
    originalWarn(...args);
  };
  
  // Enhanced error logging for development
  console.error = (...args) => {
    originalError(...args);
    // Also log to Metro bundler
    if (typeof __DEV__ !== 'undefined' && __DEV__) {
      console.log('🚨 ERROR:', ...args);
    }
  };
  
  // Capture unhandled errors
  const originalHandler = ErrorUtils.getGlobalHandler();
  ErrorUtils.setGlobalHandler((error, isFatal) => {
    console.log('💥 UNHANDLED ERROR:', error, isFatal);
    originalHandler(error, isFatal);
  });
}

// Must be exported or Fast Refresh won't update the context
export function App() {
  const ctx = require.context('./app');
  return (
    <ServiceProvider>
      <ExpoRoot context={ctx} />
      <StatusBar style="light" />
      <DebugConsole />
    </ServiceProvider>
  );
}
