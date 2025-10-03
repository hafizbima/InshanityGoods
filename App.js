import * as React from 'react';
import MyStack from './src/screens/AppStack';
import { NativeBaseProvider } from 'native-base';
import { AppRegistry } from 'react-native';

function App() {
  return (
    <NativeBaseProvider>
      <MyStack />
    </NativeBaseProvider>
  );
}

AppRegistry.registerComponent('main', () => App);

export default App;
