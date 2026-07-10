import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useTheme } from '../../../hooks/useTheme';
import { useAppStore } from '../../../app/store/useAppStore';
import { authApi } from '../api/authApi';
import { tokenStorage } from '../../../services/storage';

export const SplashScreen = ({ navigation }: any) => {
  const theme = useTheme();
  const { setAuth, clearAuth } = useAppStore();

  useEffect(() => {
    const checkAuth = async () => {
      const token = tokenStorage.getToken();
      if (!token) {
        clearAuth();
        navigation.replace('Auth');
        return;
      }

      try {
        const response = await authApi.me();
        setAuth(token, response.user);
        navigation.replace('Main');
      } catch (error) {
        clearAuth();
        navigation.replace('Auth');
      }
    };

    const timer = setTimeout(checkAuth, 1000);
    return () => clearTimeout(timer);
  }, [clearAuth, navigation, setAuth]);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.logo, theme.typography.h1, { color: theme.colors.primary }]}>
        FANTASY
      </Text>
      <Text style={[styles.subtitle, theme.typography.bodyLarge, { color: theme.colors.textSecondary }]}>
        Championship League
      </Text>
      <ActivityIndicator size="small" color={theme.colors.primary} style={styles.spinner} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    fontWeight: '800',
    letterSpacing: 2,
  },
  subtitle: {
    fontWeight: '500',
    marginTop: 4,
    letterSpacing: 1,
  },
  spinner: {
    marginTop: 32,
  },
});
