import React, { useContext } from 'react';
import { View, Text, Image, Button } from 'react-native';
import { AuthContext } from '../context/AuthContext';

const UsersScreen = () => {
  const { user, logout } = useContext(AuthContext);

  if (!user) return null;

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Image source={{ uri: user.profilePic }} style={{ width: 100, height: 100, borderRadius: 50 }} />
      <Text style={{ fontSize: 20, marginTop: 10 }}>{user.name}</Text>
      <Text style={{ color: 'gray' }}>{user.email}</Text>
      <Text style={{ color: 'gray' }}>{user.phone}</Text>

      <Text style={{ marginTop: 20 }}>Welcome to the Users Screen!</Text>

      <Button title="Logout" onPress={logout} />
    </View>
  );
}

export default UsersScreen;