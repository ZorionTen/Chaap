import { StatusBar } from 'expo-status-bar';
import { View, Text } from 'react-native';
import './globals.css';

export default function App() {
  console.log('🚀 Minimal App starting...');
  
  return (
    <View className="flex-1 bg-slate-900 justify-center items-center">
      <Text className="text-white text-2xl font-vt323">Chaap App</Text>
      <Text className="text-slate-400 text-base font-vt323 mt-4">Minimal setup working!</Text>
      <StatusBar style="light" />
    </View>
  );
}

// Add displayName for dev tools
App.displayName = 'App';
