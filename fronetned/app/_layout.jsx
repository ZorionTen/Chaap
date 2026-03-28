import { StatusBar } from 'expo-status-bar';
import './globals.css';
import { Stack } from 'expo-router';
import { AuthProvider } from './context/AuthContext';
import { ServiceProvider } from './services/ServiceContext';

export default function RootLayout() {
  return (
    <ServiceProvider>
      <AuthProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: '#0a0a0f',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            contentStyle: {
              backgroundColor: '#0a0a0f',
            },
          }}
        >
          <Stack.Screen 
            name="login" 
            options={{ 
              title: 'Sign In',
              headerShown: false,
            }} 
          />
          <Stack.Screen 
            name="register" 
            options={{ 
              title: 'Sign Up',
              headerShown: false,
            }} 
          />
          <Stack.Screen 
            name="screens/Profile" 
            options={{ 
              title: 'Profile',
            }} 
          />
        </Stack>
      </AuthProvider>
    </ServiceProvider>
  );
}
