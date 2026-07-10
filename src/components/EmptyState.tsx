import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import Icon from 'react-native-vector-icons/Ionicons';
import { Button } from './Button';

interface EmptyStateProps {
  title: string;
  description: string;
  iconName?: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  iconName = 'document-text-outline',
  actionLabel,
  onActionPress,
}) => {
  const theme = useTheme();

  return (
    <View style={[styles.container, { padding: theme.spacing.xl }]}>
      <Icon name={iconName} size={48} color={theme.colors.textMuted} style={styles.icon} />
      <Text
        style={[
          styles.title,
          theme.typography.h3,
          { color: theme.colors.text, marginBottom: theme.spacing.xs },
        ]}
      >
        {title}
      </Text>
      <Text
        style={[
          styles.description,
          theme.typography.bodyMedium,
          { color: theme.colors.textSecondary, marginBottom: theme.spacing.lg },
        ]}
      >
        {description}
      </Text>
      {actionLabel && onActionPress && (
        <Button title={actionLabel} onPress={onActionPress} variant="outline" />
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
  description: {
    textAlign: 'center',
  },
});
