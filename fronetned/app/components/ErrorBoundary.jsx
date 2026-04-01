import React, { Component } from 'react';
import { View, Text } from 'react-native';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log error to CLI
    console.error('🚨 ERROR BOUNDARY CAUGHT ERROR:');
    console.error('Error:', error);
    console.error('Error Info:', errorInfo);
    console.error('Component Stack:', errorInfo.componentStack);
    
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        <View className="flex-1 bg-slate-900 justify-center items-center p-6">
          <Text className="text-red-400 text-xl font-vt323 mb-4">Something went wrong!</Text>
          <Text className="text-slate-400 text-sm font-vt323 mb-2">Error: {this.state.error?.message}</Text>
          <Text className="text-slate-500 text-xs font-vt323">Check CLI for details</Text>
        </View>
      );
    }

    return this.props.children;
  }
}

// Add displayName for dev tools
ErrorBoundary.displayName = 'ErrorBoundary';

export default ErrorBoundary;
