import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { useTheme } from '../../../hooks/useTheme';
import { Card } from '../../../components/Card';
import { Group } from '../types';
import Icon from 'react-native-vector-icons/Ionicons';

interface CompetitionCardProps {
  group: Group & { role?: string | null };
  onPress: () => void;
}

export const CompetitionCard: React.FC<CompetitionCardProps> = ({ group, onPress }) => {
  const theme = useTheme();

  return (
    <Card onPress={onPress} style={styles.card}>
      <View style={styles.container}>
        <View style={styles.textContainer}>
          <Text numberOfLines={1} style={[styles.name, theme.typography.h3, { color: theme.colors.text }]}>
            {group.name}
          </Text>
          <View style={styles.inviteContainer}>
            <Icon name="key-outline" size={14} color={theme.colors.textSecondary} style={styles.icon} />
            <Text style={[styles.inviteText, theme.typography.bodySmall, { color: theme.colors.textSecondary }]}>
              Code: {group.inviteCode}
            </Text>
          </View>
        </View>
        <View style={[
          styles.badge,
          {
            backgroundColor: group.role === 'ADMIN' ? theme.colors.primaryLight : (theme.dark ? '#334155' : '#f1f5f9'),
          }
        ]}>
          <Text style={[
            styles.badgeText,
            theme.typography.caption,
            {
              color: group.role === 'ADMIN' ? theme.colors.primary : theme.colors.textSecondary,
              fontWeight: '600',
            }
          ]}>
            {group.role ?? 'MEMBER'}
          </Text>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 6,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textContainer: {
    flex: 1,
    marginRight: 12,
  },
  name: {
    fontWeight: '700',
  },
  inviteContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  icon: {
    marginRight: 4,
  },
  inviteText: {
    fontWeight: '500',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
  },
  badgeText: {
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
