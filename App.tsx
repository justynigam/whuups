import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <StatusBar translucent backgroundColor="transparent" />
      <AppNavigator />
    </SafeAreaProvider>
  );
}

export default App;
