import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import { useTheme } from '../../../hooks/useTheme';
import { useGroups } from '../../competitions/hooks/useCompetitions';
import { useLeaderboard } from '../hooks/useLeaderboard';
import { useLeaderboardSocket } from '../hooks/useLeaderboardSocket';
import { AppBar } from '../../../components/AppBar';
import { LoadingView } from '../../../components/LoadingView';
import { EmptyState } from '../../../components/EmptyState';
import { Button } from '../../../components/Button';
import Icon from 'react-native-vector-icons/Ionicons';

export const LeaderboardScreen = () => {
  const theme = useTheme();
  const { groups, isLoading: isGroupsLoading } = useGroups();
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [pickerVisible, setPickerVisible] = useState(false);

  const selectedGroup = groups.find((g) => g.id === selectedGroupId);

  useEffect(() => {
    if (groups.length > 0 && !selectedGroupId) {
      setSelectedGroupId(groups[0].id);
    }
  }, [groups, selectedGroupId]);

  const { rankings, isLoading: isBoardLoading, refetch } = useLeaderboard(selectedGroupId || '');
  
  // Connect to leaderboard websocket to listen for updates
  useLeaderboardSocket(selectedGroupId);

  const renderRankItem = ({ item }: { item: any }) => {
    const isTopThree = item.rank <= 3;
    const medalColor = item.rank === 1 ? '#fbbf24' : item.rank === 2 ? '#94a3b8' : '#b45309';

    return (
      <View style={[styles.rankRow, { borderBottomColor: theme.colors.border }]}>
        <View style={styles.rankLeft}>
          <View style={styles.rankNumContainer}>
            {isTopThree ? (
              <Icon name="medal" size={20} color={medalColor} />
            ) : (
              <Text style={[theme.typography.bodyMedium, { color: theme.colors.textSecondary, fontWeight: '600' }]}>
                {item.rank}
              </Text>
            )}
          </View>
          <Text style={[theme.typography.bodyMedium, { color: theme.colors.text, fontWeight: '500', marginLeft: 8 }]}>
            {item.name}
          </Text>
        </View>
        <Text style={[theme.typography.bodyLarge, { color: theme.colors.primary, fontWeight: '700' }]}>
          {item.score} pts
        </Text>
      </View>
    );
  };

  if (isGroupsLoading) {
    return <LoadingView message="Loading leagues..." />;
  }

  if (groups.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <AppBar title="Leaderboard" />
        <EmptyState
          title="No Leagues Joined"
          description="You must be in a league to view standings. Create or join a league on the Dashboard."
          iconName="ribbon-outline"
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <AppBar title="Standings" />

      {/* Picker Header Selector */}
      <TouchableOpacity
        onPress={() => setPickerVisible(true)}
        activeOpacity={0.8}
        style={[
          styles.selector,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            padding: theme.spacing.md,
          },
        ]}
      >
        <View style={styles.selectorContent}>
          <Icon name="trophy-outline" size={20} color={theme.colors.primary} />
          <Text style={[styles.selectorText, theme.typography.bodyLarge, { color: theme.colors.text, marginLeft: 8 }]}>
            {selectedGroup?.name || 'Select a League...'}
          </Text>
        </View>
        <Icon name="chevron-down" size={16} color={theme.colors.textSecondary} />
      </TouchableOpacity>

      {/* Rankings List */}
      {isBoardLoading && rankings.length === 0 ? (
        <LoadingView message="Loading standings..." fullscreen={false} />
      ) : (
        <FlatList
          data={rankings}
          keyExtractor={(item) => item.userId}
          contentContainerStyle={styles.listContent}
          renderItem={renderRankItem}
          refreshing={isBoardLoading}
          onRefresh={refetch}
          ListEmptyComponent={
            <EmptyState
              title="No Standings Yet"
              description="Standings will appear once active events are scored."
              iconName="ribbon-outline"
            />
          }
        />
      )}

      {/* LEAGUE SELECTOR PICKER MODAL */}
      <Modal
        visible={pickerVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setPickerVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setPickerVisible(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={[styles.modalDialog, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
                <Text style={[styles.modalTitle, theme.typography.h3, { color: theme.colors.text }]}>
                  Select League
                </Text>
                
                <ScrollView contentContainerStyle={styles.scrollContent}>
                  {groups.map((group) => {
                    const isSelected = group.id === selectedGroupId;
                    return (
                      <TouchableOpacity
                        key={group.id}
                        onPress={() => {
                          setSelectedGroupId(group.id);
                          setPickerVisible(false);
                        }}
                        activeOpacity={0.7}
                        style={[
                          styles.pickerItem,
                          { borderBottomColor: theme.colors.border },
                          isSelected && { backgroundColor: theme.colors.primaryLight },
                        ]}
                      >
                        <Text style={[
                          theme.typography.bodyMedium,
                          {
                            color: isSelected ? theme.colors.primary : theme.colors.text,
                            fontWeight: isSelected ? '700' : '500',
                          }
                        ]}>
                          {group.name}
                        </Text>
                        {isSelected && (
                          <Icon name="checkmark" size={18} color={theme.colors.primary} />
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
                
                <Button
                  title="Close"
                  onPress={() => setPickerVisible(false)}
                  variant="outline"
                  style={{ marginTop: theme.spacing.md }}
                />
              </View>
            </TouchableWithoutFeedback>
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
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
  },
  selectorContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  selectorText: {
    fontWeight: '700',
  },
  listContent: {
    padding: 16,
    flexGrow: 1,
  },
  rankRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  rankLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rankNumContainer: {
    width: 24,
    alignItems: 'center',
    justifyContent: 'center',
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
    maxWidth: 320,
    maxHeight: 400,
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
  scrollContent: {
    maxHeight: 220,
  },
  pickerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
  },
});
