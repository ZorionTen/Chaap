import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useServices } from '../hooks/useServices';

const ProfileScreen = ({ route, navigation }) => {
  const { username: initialUsername, email } = route.params || {};
  const [username, setUsername] = useState(initialUsername || '');
  const [isEditing, setIsEditing] = useState(false);
  const { utils } = useServices();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          },
        },
      ]
    );
  };

  const handleUsernameSave = () => {
    const validation = utils.validateUsername(username);
    
    if (!validation) {
      Alert.alert('Invalid Username', 'Username must be 3-20 alphanumeric characters');
      return;
    }
    
    setIsEditing(false);
  };

  const handleUsernameCancel = () => {
    setUsername(initialUsername || '');
    setIsEditing(false);
  };

  return (
    <View className="flex-1 bg-slate-900 px-6 pt-8">
      <Text className="text-3xl font-bold text-center mb-12 text-slate-100 font-vt323">
        Profile
      </Text>
      
      {/* Profile Picture Placeholder */}
      <View className="items-center mb-8">
        <View className="w-24 h-24 bg-slate-800 rounded-full items-center justify-center border-2 border-slate-700">
          <Text className="text-2xl text-slate-400 font-vt323">
            {username.charAt(0).toUpperCase()}
          </Text>
        </View>
        <TouchableOpacity className="mt-3">
          <Text className="text-blue-400 text-sm font-vt323">
            Upload Photo (Coming Soon)
          </Text>
        </TouchableOpacity>
      </View>

      {/* Username Field */}
      <View className="mb-6">
        <Text className="text-slate-400 text-sm mb-2 font-vt323">
          Username
        </Text>
        {isEditing ? (
          <View className="flex-row items-center">
            <TextInput
              className="flex-1 bg-slate-800 px-4 py-3 rounded-lg text-base text-slate-100 font-vt323 border border-slate-700"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
              autoFocus
            />
            <TouchableOpacity 
              className="ml-2 bg-green-600 px-4 py-3 rounded-lg"
              onPress={handleUsernameSave}
            >
              <Text className="text-white text-sm font-vt323">Save</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              className="ml-2 bg-slate-600 px-4 py-3 rounded-lg"
              onPress={handleUsernameCancel}
            >
              <Text className="text-white text-sm font-vt323">Cancel</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View className="flex-row items-center justify-between">
            <Text className="text-slate-100 text-base font-vt323 bg-slate-800 px-4 py-3 rounded-lg flex-1">
              {username}
            </Text>
            <TouchableOpacity 
              className="ml-2 bg-blue-600 px-4 py-3 rounded-lg"
              onPress={() => setIsEditing(true)}
            >
              <Text className="text-white text-sm font-vt323">Edit</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Email Field (Non-editable) */}
      <View className="mb-8">
        <Text className="text-slate-400 text-sm mb-2 font-vt323">
          Email
        </Text>
        <Text className="text-slate-100 text-base font-vt323 bg-slate-800 px-4 py-3 rounded-lg">
          {email}
        </Text>
        <Text className="text-slate-500 text-xs mt-1 font-vt323">
          Email cannot be changed
        </Text>
      </View>

      {/* Additional Info */}
      <View className="flex-1 justify-end mb-8">
        <View className="bg-slate-800 p-4 rounded-lg">
          <Text className="text-slate-400 text-xs mb-2 font-vt323">
            Debug Info
          </Text>
          <Text className="text-slate-500 text-xs font-vt323">
            Joined: {utils.formatTimestamp(Date.now())}
          </Text>
          <Text className="text-slate-500 text-xs font-vt323">
            User ID: {utils.decodeToken('demo.token.123')?.sub || 'demo-user'}
          </Text>
        </View>
      </View>

      {/* Logout Button */}
      <TouchableOpacity 
        className="bg-red-600 py-4 rounded-lg items-center justify-center mb-8" 
        onPress={handleLogout}
      >
        <Text className="text-white text-base font-semibold font-vt323">
          Logout
        </Text>
      </TouchableOpacity>
    </View>
  );
};

// Add displayName for dev tools
ProfileScreen.displayName = 'ProfileScreen';

export default ProfileScreen;
