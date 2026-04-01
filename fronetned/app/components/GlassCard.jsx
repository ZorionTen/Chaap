import React from 'react';
import { View } from 'react-native';

/**
 * GlassCard - Smoked glass container component
 * Used for main content containers with frosted glass effect
 */
const GlassCard = ({ children, className = '' }) => {
  return (
    <View className={`bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl w-full ${className}`}>
      {children}
    </View>
  );
};

// Add displayName for dev tools
GlassCard.displayName = 'GlassCard';

export default GlassCard;
