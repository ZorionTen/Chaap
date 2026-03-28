import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { ServiceProvider } from './app/services/ServiceContext';
import AppNavigator from './app/navigation/AppNavigator';
import './globals.css';

// Suppress InteractionManager deprecation warning from react-navigation
if (typeof __DEV__ !== 'undefined' && __DEV__) {
  const originalWarn = console.warn;
  console.warn = (...args) => {
    if (typeof args[0] === 'string' && args[0].includes('InteractionManager has been deprecated')) {
      return;
    }
    originalWarn(...args);
  };
}

export default function App() {
  return (
    <ServiceProvider>
      <NavigationContainer>
        <View className="flex-1 bg-slate-900">
          <AppNavigator />
          <StatusBar style="light" />
        </View>
      </NavigationContainer>
    </ServiceProvider>
  );
}
