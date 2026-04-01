import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

/**
 * DebugConsole - Development tool for capturing console logs
 * Only renders in development mode
 */
const DebugConsole = () => {
  const [logs, setLogs] = useState([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only run in development
    if (__DEV__) {
      const originalLog = console.log;
      const originalError = console.error;
      const originalWarn = console.warn;

      const addLog = (type, ...args) => {
        const message = args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
        ).join(' ');
        
        setLogs(prev => [...prev.slice(-50), {
          type,
          message,
          timestamp: new Date().toLocaleTimeString()
        }]);
      };

      // Override console methods
      console.log = (...args) => {
        originalLog(...args);
        addLog('LOG', ...args);
      };

      console.error = (...args) => {
        originalError(...args);
        addLog('ERROR', ...args);
      };

      console.warn = (...args) => {
        originalWarn(...args);
        addLog('WARN', ...args);
      };

      // Cleanup on unmount
      return () => {
        console.log = originalLog;
        console.error = originalError;
        console.warn = originalWarn;
      };
    }
  }, []);

  // Don't render in production
  if (!__DEV__) return null;

  const getLogColor = (type) => {
    switch (type) {
      case 'ERROR': return 'text-red-400';
      case 'WARN': return 'text-yellow-400';
      case 'LOG': return 'text-green-400';
      default: return 'text-slate-400';
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <TouchableOpacity
        className="absolute top-20 right-4 bg-red-600 p-2 rounded-full z-50"
        onPress={() => setIsVisible(!isVisible)}
      >
        <Text className="text-white text-xs font-vt323">BUG</Text>
      </TouchableOpacity>

      {/* Debug Console */}
      {isVisible && (
        <View className="absolute inset-0 bg-black/90 z-40 p-4">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-white text-lg font-vt323">Debug Console</Text>
            <TouchableOpacity
              className="bg-red-600 px-3 py-1 rounded"
              onPress={() => setLogs([])}
            >
              <Text className="text-white text-sm font-vt323">Clear</Text>
            </TouchableOpacity>
          </View>

          <ScrollView className="flex-1 mb-16">
            {logs.map((log, index) => (
              <View key={index} className="mb-2 border-b border-slate-700 pb-2">
                <Text className="text-slate-500 text-xs font-vt323">
                  {log.timestamp}
                </Text>
                <Text className={`${getLogColor(log.type)} text-sm font-mono font-vt323`}>
                  [{log.type}] {log.message}
                </Text>
              </View>
            ))}
          </ScrollView>

          <TouchableOpacity
            className="absolute top-4 right-4 bg-slate-600 p-2 rounded"
            onPress={() => setIsVisible(false)}
          >
            <Text className="text-white text-sm font-vt323">Close</Text>
          </TouchableOpacity>
        </View>
      )}
    </>
  );
};

export default DebugConsole;
