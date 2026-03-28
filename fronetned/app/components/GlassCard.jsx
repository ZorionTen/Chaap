import React from 'react';
import { View } from 'react-native';

/**
 * GlassCard - Smoked glass container component
 * Used for main content containers with frosted glass effect
 */
const GlassCard = ({ children, className = '', style }) => {
  return (
    <View
      className={`bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl w-full ${className}`}
      style={style}
    >
      {children}
    </View>
  );
};

export default GlassCard;
