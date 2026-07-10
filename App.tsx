import 'react-native-gesture-handler';
import React from 'react';
import { AppProviders } from './src/app/providers/AppProviders';
import { AppNavigator } from './src/app/navigation/AppNavigator';

function App(): React.JSX.Element {
  return (
    <AppProviders>
      <AppNavigator />
    </AppProviders>
  );
}

export default App;
