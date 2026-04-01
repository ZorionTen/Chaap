import React from 'react';
import { TextInput, View } from 'react-native';

/**
 * GlassInput - Smoked glass text input component
 * Dark theme with blue focus state
 */
const GlassInput = ({
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
  autoComplete,
  className = '',
}) => {
  return (
    <View className={`bg-black/30 border border-white/20 rounded-xl w-full overflow-hidden focus:border-blue-500/50 ${className}`}>
      <TextInput
        className="px-4 py-4 text-base text-white/90 w-full font-vt323"
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="rgba(255, 255, 255, 0.4)"
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoComplete={autoComplete}
      />
    </View>
  );
};

// Add displayName for dev tools
GlassInput.displayName = 'GlassInput';

export default GlassInput;
