import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';

/**
 * GlassButton - Primary action button with gradient-like styling
 * Blue to purple gradient theme
 */
const GlassButton = ({
  onPress,
  title,
  loading = false,
  disabled = false,
  variant = 'primary',
  className = '',
}) => {
  const baseStyles = 'py-4 px-6 rounded-xl items-center justify-center w-full';

  const variantStyles = {
    primary: 'bg-blue-600',
    secondary: 'bg-white/10 border border-white/20',
    ghost: 'bg-transparent',
  };

  const textStyles = {
    primary: 'text-white font-semibold text-base',
    secondary: 'text-white/90 font-medium text-base',
    ghost: 'text-blue-400 font-medium text-base',
  };

  // Use slate-compliant colors
  const bgStyles = {
    primary: 'bg-blue-600',
    secondary: 'bg-white/10 border border-white/20',
    ghost: 'bg-transparent',
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      className={`${baseStyles} ${bgStyles[variant]} active:opacity-80 ${disabled ? 'opacity-50' : ''} ${className}`}
    >
      {loading ? (
        <ActivityIndicator color="white" />
      ) : (
        <Text className={`${textStyles[variant]} font-vt323`}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

// Add displayName for dev tools
GlassButton.displayName = 'GlassButton';

export default GlassButton;
