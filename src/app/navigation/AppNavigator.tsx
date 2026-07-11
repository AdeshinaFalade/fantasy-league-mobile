import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from './types';
import { SplashScreen } from '../../features/auth/screens/SplashScreen';
import { AuthNavigator } from './AuthNavigator';
import { TabNavigator } from './TabNavigator';
import { CompetitionDetailsScreen } from '../../features/competitions/screens/CompetitionDetailsScreen';
import { SubmitPredictionScreen } from '../../features/competitions/screens/SubmitPredictionScreen';
import { useTheme } from '../../hooks/useTheme';
import { useAppStore } from '../store/useAppStore';

import { CreateEventScreen } from '../../features/competitions/screens/CreateEventScreen';

const Stack = createStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  const theme = useTheme();
  const isAuthenticated = useAppStore((state) => state.isAuthenticated);

  const navigationTheme = {
    dark: theme.dark,
    colors: {
      primary: theme.colors.primary,
      background: theme.colors.background,
      card: theme.colors.surface,
      text: theme.colors.text,
      border: theme.colors.border,
      notification: theme.colors.notification,
    },
    fonts: {
      regular: {
        fontFamily: 'System',
        fontWeight: '400' as const,
      },
      medium: {
        fontFamily: 'System',
        fontWeight: '500' as const,
      },
      bold: {
        fontFamily: 'System',
        fontWeight: '700' as const,
      },
      heavy: {
        fontFamily: 'System',
        fontWeight: '800' as const,
      },
    },
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="Splash"
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Auth" component={AuthNavigator} />
        <Stack.Screen name="Main" component={TabNavigator} />
        <Stack.Screen name="CompetitionDetails" component={CompetitionDetailsScreen} />
        <Stack.Screen name="SubmitPrediction" component={SubmitPredictionScreen} />
        <Stack.Screen name="CreateEvent" component={CreateEventScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
