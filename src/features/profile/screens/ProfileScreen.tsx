import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, ScrollView } from 'react-native';
import { useTheme } from '../../../hooks/useTheme';
import { useAppStore } from '../../../app/store/useAppStore';
import { useAuth } from '../../auth/hooks/useAuth';
import { AppBar } from '../../../components/AppBar';
import { Avatar } from '../../../components/Avatar';
import { Button } from '../../../components/Button';
import { ConfirmationDialog } from '../../../components/ConfirmationDialog';
import { Card } from '../../../components/Card';
import Icon from 'react-native-vector-icons/Ionicons';

export const ProfileScreen = ({ navigation }: any) => {
  const theme = useTheme();
  const { user, theme: activeThemeMode, toggleTheme } = useAppStore();
  const { logout, loading: isLoggingOut } = useAuth();
  
  const [logoutDialogVisible, setLogoutDialogVisible] = useState(false);

  const handleLogout = async () => {
    setLogoutDialogVisible(false);
    try {
      await logout();
      navigation.replace('Auth');
    } catch (err) {
      navigation.replace('Auth');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <AppBar title="Profile" />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* USER DETAIL HEADER */}
        <View style={styles.header}>
          <Avatar name={user?.name || 'User'} size={80} style={styles.avatar} />
          <Text style={[styles.name, theme.typography.h2, { color: theme.colors.text }]}>
            {user?.name || 'Fantasy Competitor'}
          </Text>
          <Text style={[theme.typography.bodyMedium, { color: theme.colors.textSecondary }]}>
            {user?.email || '—'}
          </Text>
        </View>

        {/* SETTINGS CARD */}
        <Text style={[styles.sectionTitle, theme.typography.bodyLarge, { color: theme.colors.textSecondary }]}>
          Preferences
        </Text>
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Icon name="moon-outline" size={22} color={theme.colors.text} />
              <Text style={[styles.rowLabel, theme.typography.bodyLarge, { color: theme.colors.text }]}>
                Dark Mode
              </Text>
            </View>
            <Switch
              value={activeThemeMode === 'dark'}
              onValueChange={toggleTheme}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary + '50' }}
              thumbColor={activeThemeMode === 'dark' ? theme.colors.primary : (theme.dark ? '#64748b' : '#cbd5e1')}
            />
          </View>
        </Card>

        {/* ACCOUNT INFO CARD */}
        <Text style={[styles.sectionTitle, theme.typography.bodyLarge, { color: theme.colors.textSecondary }]}>
          Account Details
        </Text>
        <Card style={styles.card}>
          <View style={[styles.infoRow, { borderBottomColor: theme.colors.border }]}>
            <Text style={[theme.typography.bodyMedium, { color: theme.colors.textSecondary }]}>
              Membership Role
            </Text>
            <Text style={[theme.typography.bodyMedium, { color: theme.colors.text, fontWeight: '600' }]}>
              {user?.role || 'User'}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={[theme.typography.bodyMedium, { color: theme.colors.textSecondary }]}>
              Account ID
            </Text>
            <Text numberOfLines={1} style={[theme.typography.bodyMedium, { color: theme.colors.text, fontWeight: '600', maxWidth: 180 }]}>
              {user?.id || '—'}
            </Text>
          </View>
        </Card>

        {/* ACTIONS */}
        <Button
          title="Sign Out"
          onPress={() => setLogoutDialogVisible(true)}
          variant="danger"
          iconName="log-out-outline"
          loading={isLoggingOut}
          style={styles.logoutButton}
        />
      </ScrollView>

      {/* LOGOUT CONFIRMATION DIALOG */}
      <ConfirmationDialog
        visible={logoutDialogVisible}
        title="Sign Out"
        message="Are you sure you want to sign out? You will need to log back in to access your leagues."
        confirmLabel="Sign Out"
        isDestructive
        onConfirm={handleLogout}
        onCancel={() => setLogoutDialogVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    width: '100%',
    padding: 16,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginVertical: 24,
  },
  avatar: {
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  name: {
    fontWeight: '700',
  },
  sectionTitle: {
    alignSelf: 'flex-start',
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    width: '100%',
    marginVertical: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowLabel: {
    marginLeft: 12,
    fontWeight: '500',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  logoutButton: {
    width: '100%',
    marginTop: 36,
  },
});
