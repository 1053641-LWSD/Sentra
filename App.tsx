import React from 'react';
import {StatusBar} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import {AppProvider} from './src/context/AppContext';
import {SafeCallProvider} from './src/context/SafeCallContext';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <SafeCallProvider>
          <NavigationContainer>
            <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
            <AppNavigator />
          </NavigationContainer>
        </SafeCallProvider>
      </AppProvider>
    </SafeAreaProvider>
  );
}

export default App;
