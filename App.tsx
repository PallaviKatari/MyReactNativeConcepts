import React from 'react';
import {AuthProvider} from './src/context/AuthContext';
import StackNavigator from './src/navigation/StackNavigator';

const App = () => {
  return (
    <AuthProvider>
      <StackNavigator />
    </AuthProvider>
  );
};

export default App;