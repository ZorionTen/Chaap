import React, { useState } from 'react';
import { View, Text, KeyboardAvoidingView, Platform, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from './context/AuthContext';
import { registerUser } from './services/authService';
import GlassCard from './components/GlassCard';
import GlassInput from './components/GlassInput';
import GlassButton from './components/GlassButton';

const Register = () => {
  const router = useRouter();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    full_name: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const updateField = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.username) {
      newErrors.username = 'Username is required';
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    } else if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) {
      newErrors.username = 'Only letters, numbers, and underscores allowed';
    }

    if (!formData.full_name) {
      newErrors.full_name = 'Full name is required';
    } else if (formData.full_name.trim().length < 2) {
      newErrors.full_name = 'Full name must be at least 2 characters';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    setErrors({});

    const { confirmPassword, ...registrationData } = formData;
    const result = await registerUser(registrationData);

    if (result.success) {
      await login(result.data);
      router.replace('/screens/Profile');
    } else {
      if (result.errors) {
        const apiErrors = {};
        result.errors.forEach((err) => {
          if (err.includes('email')) apiErrors.email = err;
          else if (err.includes('username')) apiErrors.username = err;
          else if (err.includes('password')) apiErrors.password = err;
        });
        setErrors({ ...errors, ...apiErrors, general: result.error });
      } else {
        setErrors({ general: result.error });
      }
    }

    setIsLoading(false);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      <View className="flex-1 bg-[#0a0a0f]">
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center' }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="w-full px-6 py-12">
            {/* Background gradient effect */}
            <View className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/10 to-transparent" />

            {/* Main content */}
            <View className="w-full max-w-sm gap-6 z-10 mx-auto">
              {/* Header */}
              <View className="items-center gap-2">
                <Text className="text-4xl font-bold text-white/90 text-center">
                  Create Account
                </Text>
                <Text className="text-base text-white/50 text-center">
                  Sign up to get started
                </Text>
              </View>

              {/* Form Card */}
              <GlassCard className="p-6">
                <View className="gap-4">
                  {/* Email Input */}
                  <View className="w-full gap-1">
                    <GlassInput
                      value={formData.email}
                      onChangeText={(text) => updateField('email', text)}
                      placeholder="Email"
                      keyboardType="email-address"
                      autoComplete="email"
                    />
                    {errors.email && (
                      <Text className="text-red-400 text-sm">{errors.email}</Text>
                    )}
                  </View>

                  {/* Username Input */}
                  <View className="w-full gap-1">
                    <GlassInput
                      value={formData.username}
                      onChangeText={(text) => updateField('username', text)}
                      placeholder="Username"
                      autoComplete="username"
                      autoCapitalize="none"
                    />
                    {errors.username && (
                      <Text className="text-red-400 text-sm">{errors.username}</Text>
                    )}
                  </View>

                  {/* Full Name Input */}
                  <View className="w-full gap-1">
                    <GlassInput
                      value={formData.full_name}
                      onChangeText={(text) => updateField('full_name', text)}
                      placeholder="Full Name"
                      autoComplete="name"
                    />
                    {errors.full_name && (
                      <Text className="text-red-400 text-sm">{errors.full_name}</Text>
                    )}
                  </View>

                  {/* Password Input */}
                  <View className="w-full gap-1">
                    <GlassInput
                      value={formData.password}
                      onChangeText={(text) => updateField('password', text)}
                      placeholder="Password"
                      secureTextEntry
                      autoComplete="new-password"
                    />
                    {errors.password && (
                      <Text className="text-red-400 text-sm">{errors.password}</Text>
                    )}
                  </View>

                  {/* Confirm Password Input */}
                  <View className="w-full gap-1">
                    <GlassInput
                      value={formData.confirmPassword}
                      onChangeText={(text) => updateField('confirmPassword', text)}
                      placeholder="Confirm Password"
                      secureTextEntry
                      autoComplete="new-password"
                    />
                    {errors.confirmPassword && (
                      <Text className="text-red-400 text-sm">{errors.confirmPassword}</Text>
                    )}
                  </View>

                  {/* General Error */}
                  {errors.general && (
                    <Text className="text-red-400 text-sm text-center">
                      {errors.general}
                    </Text>
                  )}

                  {/* Register Button */}
                  <View className="pt-2">
                    <GlassButton
                      title="Sign Up"
                      onPress={handleRegister}
                      loading={isLoading}
                      variant="primary"
                    />
                  </View>
                </View>
              </GlassCard>

              {/* Login Link */}
              <View className="items-center">
                <TouchableOpacity onPress={() => router.push('/login')}>
                  <Text className="text-white/60 text-center">
                    Already have an account?{' '}
                    <Text className="text-blue-400 font-semibold">Sign in</Text>
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
};

// Add displayName for dev tools
Register.displayName = 'Register';

export default Register;
