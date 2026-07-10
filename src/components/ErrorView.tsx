import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import Icon from 'react-native-vector-icons/Ionicons';
import { Button } from './Button';

interface ErrorViewProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorView: React.FC<ErrorViewProps> = ({ message, onRetry }) => {
  const theme = useTheme();

  return (
    <View style={[styles.container, { padding: theme.spacing.xl }]}>
      <Icon name="alert-circle-outline" size={48} color={theme.colors.error} style={styles.icon} />
      <Text
        style={[
          styles.title,
          theme.typography.h3,
          { color: theme.colors.text, marginBottom: theme.spacing.xs },
        ]}
      >
        Oops! Something went wrong
      </Text>
      <Text
        style={[
          styles.message,
          theme.typography.bodyMedium,
          { color: theme.colors.textSecondary, marginBottom: theme.spacing.lg },
        ]}
      >
        {message}
      </Text>
      {onRetry && (
        <Button title="Retry Request" onPress={onRetry} variant="primary" />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  icon: {
    marginBottom: 16,
  },
  title: {
    fontWeight: '600',
    textAlign: 'center',
  },
  message: {
    textAlign: 'center',
  },
});
