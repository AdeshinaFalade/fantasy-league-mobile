import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Modal,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
} from 'react-native';
import { useTheme } from '../../../hooks/useTheme';
import { useGroups } from '../hooks/useCompetitions';
import { useAppStore } from '../../../app/store/useAppStore';
import { CompetitionCard } from '../components/CompetitionCard';
import { Button } from '../../../components/Button';
import { TextField } from '../../../components/TextField';
import { LoadingView } from '../../../components/LoadingView';
import { EmptyState } from '../../../components/EmptyState';
import { Avatar } from '../../../components/Avatar';
import { AppBar } from '../../../components/AppBar';

export const HomeScreen = ({ navigation }: any) => {
  const theme = useTheme();
  const user = useAppStore((state) => state.user);
  const {
    groups,
    isLoading,
    isRefetching,
    refetch,
    createGroup,
    isCreating,
    joinGroup,
    isJoining,
  } = useGroups();

  // Dialog states
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [joinModalVisible, setJoinModalVisible] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [errorText, setErrorText] = useState<string | null>(null);

  const handleCreateGroup = async () => {
    if (!newGroupName.trim()) return;
    setErrorText(null);
    try {
      await createGroup({ name: newGroupName.trim() });
      setNewGroupName('');
      setCreateModalVisible(false);
    } catch (err: any) {
      setErrorText(err.message || 'Failed to create group');
    }
  };

  const handleJoinGroup = async () => {
    if (!inviteCode.trim()) return;
    setErrorText(null);
    try {
      await joinGroup({ inviteCode: inviteCode.trim().toUpperCase() });
      setInviteCode('');
      setJoinModalVisible(false);
    } catch (err: any) {
      setErrorText(err.message || 'Failed to join group');
    }
  };

  const renderHeader = () => (
    <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
      <View style={styles.userSection}>
        <Avatar name={user?.name || 'User'} size={46} />
        <View style={styles.userText}>
          <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary }]}>
            Welcome back,
          </Text>
          <Text numberOfLines={1} style={[theme.typography.h3, { color: theme.colors.text, fontWeight: '700' }]}>
            {user?.name || 'Championship Competitor'}
          </Text>
        </View>
      </View>
      
      <View style={styles.actionRow}>
        <Button
          title="Create League"
          onPress={() => {
            setErrorText(null);
            setCreateModalVisible(true);
          }}
          variant="primary"
          iconName="add-circle-outline"
          style={styles.actionBtn}
        />
        <Button
          title="Join League"
          onPress={() => {
            setErrorText(null);
            setJoinModalVisible(true);
          }}
          variant="outline"
          iconName="enter-outline"
          style={styles.actionBtn}
        />
      </View>
      <Text style={[styles.sectionTitle, theme.typography.bodyLarge, { color: theme.colors.textSecondary }]}>
        My Active Leagues
      </Text>
    </View>
  );

  if (isLoading && !isRefetching) {
    return <LoadingView message="Loading leagues..." />;
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <AppBar title="Dashboard" />
      
      <FlatList
        data={groups}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={[styles.listContent, { paddingBottom: theme.spacing.xl }]}
        renderItem={({ item }) => (
          <CompetitionCard
            group={item}
            onPress={() => navigation.navigate('CompetitionDetails', { id: item.id, name: item.name })}
          />
        )}
        refreshing={isRefetching}
        onRefresh={refetch}
        ListEmptyComponent={
          <EmptyState
            title="No Leagues Joined"
            description="Challenge your friends by creating a new league or join an existing league using an invite code."
            iconName="trophy-outline"
            actionLabel="Create a League"
            onActionPress={() => setCreateModalVisible(true)}
          />
        }
      />

      {/* CREATE LEAGUE MODAL */}
      <Modal
        visible={createModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setCreateModalVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setCreateModalVisible(false)}>
          <View style={styles.modalOverlay}>
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={{ width: '100%', alignItems: 'center' }}
            >
              <TouchableWithoutFeedback>
                <View style={[styles.modalDialog, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
                  <Text style={[styles.modalTitle, theme.typography.h3, { color: theme.colors.text }]}>
                    Create New League
                  </Text>
                  
                  {errorText && (
                    <Text style={[styles.errorText, theme.typography.bodySmall, { color: theme.colors.error }]}>
                      {errorText}
                    </Text>
                  )}

                  <TextField
                    label="League Name"
                    placeholder="Enter league name"
                    autoFocus
                    value={newGroupName}
                    onChangeText={setNewGroupName}
                    containerStyle={{ marginBottom: theme.spacing.lg }}
                  />

                  <View style={styles.modalButtons}>
                    <Button
                      title="Cancel"
                      onPress={() => setCreateModalVisible(false)}
                      variant="outline"
                      style={styles.modalBtn}
                    />
                    <Button
                      title="Create"
                      onPress={handleCreateGroup}
                      loading={isCreating}
                      disabled={!newGroupName.trim()}
                      style={styles.modalBtn}
                    />
                  </View>
                </View>
              </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* JOIN LEAGUE MODAL */}
      <Modal
        visible={joinModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setJoinModalVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setJoinModalVisible(false)}>
          <View style={styles.modalOverlay}>
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={{ width: '100%', alignItems: 'center' }}
            >
              <TouchableWithoutFeedback>
                <View style={[styles.modalDialog, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
                  <Text style={[styles.modalTitle, theme.typography.h3, { color: theme.colors.text }]}>
                    Join Existing League
                  </Text>
                  
                  {errorText && (
                    <Text style={[styles.errorText, theme.typography.bodySmall, { color: theme.colors.error }]}>
                      {errorText}
                    </Text>
                  )}

                  <TextField
                    label="Invite Code"
                    placeholder="E.g., ABC12D"
                    autoCapitalize="characters"
                    autoFocus
                    value={inviteCode}
                    onChangeText={setInviteCode}
                    containerStyle={{ marginBottom: theme.spacing.lg }}
                  />

                  <View style={styles.modalButtons}>
                    <Button
                      title="Cancel"
                      onPress={() => setJoinModalVisible(false)}
                      variant="outline"
                      style={styles.modalBtn}
                    />
                    <Button
                      title="Join"
                      onPress={handleJoinGroup}
                      loading={isJoining}
                      disabled={!inviteCode.trim()}
                      style={styles.modalBtn}
                    />
                  </View>
                </View>
              </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
    flexGrow: 1,
  },
  header: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    marginBottom: 16,
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  userText: {
    marginLeft: 12,
    flex: 1,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 12,
  },
  actionBtn: {
    flex: 1,
  },
  sectionTitle: {
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalDialog: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  modalTitle: {
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
  modalBtn: {
    flex: 1,
    minHeight: 40,
  },
  errorText: {
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
});
