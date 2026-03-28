import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useServices } from '../hooks/useServices';

const LoginScreen = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const { utils } = useServices();

  const handleLogin = () => {
    // Validate form
    const validation = utils.validateLoginForm({ username, email });
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    // Clear errors
    setErrors({});
    
    // Navigate to profile with user data
    navigation.navigate('Profile', { 
      username: username.trim(), 
      email: email.trim() 
    });
  };

  const handleInputChange = (field, value) => {
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
    
    // Update field value
    if (field === 'username') {
      setUsername(value);
    } else if (field === 'email') {
      setEmail(value);
    }
  };

  return (
    <KeyboardAvoidingView 
      className="flex-1 bg-slate-900" 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View className="flex-1 justify-center px-6">
        <Text className="text-4xl font-bold text-center mb-2 text-slate-100 font-vt323">
          Welcome Back
        </Text>
        <Text className="text-base text-center mb-12 text-slate-400 font-vt323">
          Sign in to continue
        </Text>
        
        <View className="mb-6">
          <TextInput
            className="bg-slate-800 px-4 py-4 rounded-lg text-base text-slate-100 font-vt323 border border-slate-700 w-full"
            placeholder="Username"
            placeholderTextColor="#64748b"
            value={username}
            onChangeText={(value) => handleInputChange('username', value)}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {errors.username && (
            <Text className="text-red-400 text-sm mt-2 font-vt323">
              {errors.username}
            </Text>
          )}
        </View>

        <View className="mb-8">
          <TextInput
            className="bg-slate-800 px-4 py-4 rounded-lg text-base text-slate-100 font-vt323 border border-slate-700 w-full"
            placeholder="Email"
            placeholderTextColor="#64748b"
            value={email}
            onChangeText={(value) => handleInputChange('email', value)}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          {errors.email && (
            <Text className="text-red-400 text-sm mt-2 font-vt323">
              {errors.email}
            </Text>
          )}
        </View>

        <TouchableOpacity 
          className="bg-blue-600 py-4 rounded-lg items-center justify-center" 
          onPress={handleLogin}
        >
          <Text className="text-white text-base font-semibold font-vt323">
            Sign In
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;
