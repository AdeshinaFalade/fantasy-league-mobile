import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';

interface LoadingViewProps {
  message?: string;
  fullscreen?: boolean;
}

export const LoadingView: React.FC<LoadingViewProps> = ({
  message = 'Loading...',
  fullscreen = true,
}) => {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.container,
        fullscreen
          ? { ...StyleSheet.absoluteFill, backgroundColor: theme.colors.background }
          : { padding: theme.spacing.lg },
      ]}
    >
      <ActivityIndicator size="large" color={theme.colors.primary} />
      {message ? (
        <Text
          style={[
            styles.message,
            theme.typography.bodyMedium,
            { color: theme.colors.textSecondary, marginTop: theme.spacing.md },
          ]}
        >
          {message}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  message: {
    fontWeight: '500',
  },
});
