import React, { useState } from 'react';
import { View, Text, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from './context/AuthContext';
import { loginUser } from './services/authService';
import GlassCard from './components/GlassCard';
import GlassInput from './components/GlassInput';
import GlassButton from './components/GlassButton';

const Login = () => {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    setErrors({});

    const result = await loginUser(email, password);

    if (result.success) {
      await login(result.data);
      router.replace('/screens/Profile');
    } else {
      setErrors({ general: result.error });
    }

    setIsLoading(false);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      <View className="flex-1 bg-[#0a0a0f] items-center justify-center px-6">
        {/* Background gradient effect */}
        <View className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/10 to-transparent" />

        {/* Main content */}
        <View className="w-full max-w-sm gap-8 z-10">
          {/* Header */}
          <View className="items-center gap-2">
            <Text className="text-4xl font-bold text-white/90 text-center">
              Welcome Back
            </Text>
            <Text className="text-base text-white/50 text-center">
              Sign in to continue
            </Text>
          </View>

          {/* Form Card */}
          <GlassCard className="p-6">
            <View className="gap-6">
              {/* Email Input */}
              <View className="w-full gap-2">
                <GlassInput
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    if (errors.email) setErrors({ ...errors, email: null });
                  }}
                  placeholder="Email"
                  keyboardType="email-address"
                  autoComplete="email"
                />
                {errors.email && (
                  <Text className="text-red-400 text-sm">{errors.email}</Text>
                )}
              </View>

              {/* Password Input */}
              <View className="w-full gap-2">
                <GlassInput
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    if (errors.password) setErrors({ ...errors, password: null });
                  }}
                  placeholder="Password"
                  secureTextEntry
                  autoComplete="password"
                />
                {errors.password && (
                  <Text className="text-red-400 text-sm">{errors.password}</Text>
                )}
              </View>

              {/* General Error */}
              {errors.general && (
                <Text className="text-red-400 text-sm text-center">
                  {errors.general}
                </Text>
              )}

              {/* Login Button */}
              <GlassButton
                title="Sign In"
                onPress={handleLogin}
                loading={isLoading}
                variant="primary"
              />
            </View>
          </GlassCard>

          {/* Register Link */}
          <View className="items-center">
            <TouchableOpacity onPress={() => router.push('/register')}>
              <Text className="text-white/60 text-center">
                Don't have an account?{' '}
                <Text className="text-blue-400 font-semibold">Sign up</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

// Add displayName for dev tools
Login.displayName = 'Login';

export default Login;
