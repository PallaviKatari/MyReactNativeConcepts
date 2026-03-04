import React, {useContext} from 'react';
import {View, Text, Image, Button} from 'react-native';
import {AuthContext} from '../context/AuthContext';

const UsersScreen = () => {
  const {user, logout} = useContext(AuthContext);

  if (!user) return null;

  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Image
        source={{uri: user.profilePic}}
        style={{width: 100, height: 100, borderRadius: 50}}
      />
      <Text style={{fontSize: 20, marginTop: 10}}>
        {user.name}
      </Text>
      <Text>{user.email}</Text>
      <Text>{user.phone}</Text>

      <Button title="Logout" onPress={logout} />
    </View>
  );
};

export default UsersScreen;