import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Share,
} from 'react-native';
import { useTheme } from '../../../hooks/useTheme';
import { useGroupDetails, useGroups } from '../hooks/useCompetitions';
import { useLeaderboard } from '../../leaderboard/hooks/useLeaderboard';
import { AppBar } from '../../../components/AppBar';
import { LoadingView } from '../../../components/LoadingView';
import { ErrorView } from '../../../components/ErrorView';
import { Card } from '../../../components/Card';
import { Button } from '../../../components/Button';
import Icon from 'react-native-vector-icons/Ionicons';
import dayjs from 'dayjs';

export const CompetitionDetailsScreen = ({ route, navigation }: any) => {
  const theme = useTheme();
  const { id: groupId, name: groupName } = route.params || {};

  const { groups } = useGroups();
  const { group, events, isLoading: isGroupLoading, error: groupError, refetch: refetchGroup } = useGroupDetails(groupId);
  const { rankings, isLoading: isBoardLoading, error: boardError, refetch: refetchBoard } = useLeaderboard(groupId);

  const groupFromList = groups.find((g) => g.id === groupId);
  const userRole = groupFromList?.role || group?.role || 'MEMBER';

  const [activeTab, setActiveTab] = useState<'events' | 'leaderboard'>('events');

  const isLoading = isGroupLoading || isBoardLoading;
  const error = groupError || boardError;

  const handleShareCode = async () => {
    if (!group?.inviteCode) return;
    try {
      await Share.share({
        message: `Join my Fantasy League "${group.name}"! Use invite code: ${group.inviteCode}`,
      });
    } catch (err) {
      // Ignore share cancellation
    }
  };

  const handleRefresh = async () => {
    await Promise.all([refetchGroup(), refetchBoard()]);
  };

  const renderEventItem = ({ item }: { item: any }) => {
    const startsFormatted = item.startsAt ? dayjs(item.startsAt).format('MMM D, h:mm A') : null;

    return (
      <Card
        onPress={() => navigation.navigate('SubmitPrediction', { eventId: item.id, groupId })}
        style={styles.eventCard}
      >
        <View style={styles.eventRow}>
          <View style={styles.eventInfo}>
            <Text style={[theme.typography.bodyLarge, { color: theme.colors.text, fontWeight: '600' }]}>
              {item.name}
            </Text>
            {item.description ? (
              <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary, marginTop: 4 }]}>
                {item.description}
              </Text>
            ) : null}
            {startsFormatted ? (
              <Text style={[theme.typography.caption, { color: theme.colors.textMuted, marginTop: 6 }]}>
                Starts: {startsFormatted}
              </Text>
            ) : null}
          </View>
          
          <View style={styles.badgeContainer}>
            <View style={[
              styles.statusBadge,
              {
                backgroundColor:
                  item.status === 'OPEN' ? theme.colors.success + '20' : // green with alpha
                  item.status === 'CLOSED' ? theme.colors.warning + '20' :
                  item.status === 'SCORING' ? theme.colors.primary + '20' :
                  theme.colors.border,
              }
            ]}>
              <Text style={[
                styles.statusText,
                theme.typography.caption,
                {
                  color:
                    item.status === 'OPEN' ? theme.colors.success :
                    item.status === 'CLOSED' ? theme.colors.warning :
                    item.status === 'SCORING' ? theme.colors.primary :
                    theme.colors.textSecondary,
                  fontWeight: '700',
                }
              ]}>
                {item.status}
              </Text>
            </View>
            <Icon name="chevron-forward" size={18} color={theme.colors.textMuted} style={{ marginTop: 8 }} />
          </View>
        </View>
      </Card>
    );
  };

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

  if (isLoading) {
    return <LoadingView message="Loading league details..." />;
  }

  if (error) {
    return <ErrorView message={error.message} onRetry={handleRefresh} />;
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <AppBar
        title={group?.name || groupName || 'League Info'}
        showBackButton
        onBackPress={() => {
          if (navigation.canGoBack()) {
            navigation.goBack();
          } else {
            navigation.replace('Main');
          }
        }}
        rightAction={
          group && (
            <TouchableOpacity onPress={handleShareCode} activeOpacity={0.7} style={styles.shareIcon}>
              <Icon name="share-social-outline" size={22} color={theme.colors.text} />
            </TouchableOpacity>
          )
        }
      />

      <View style={styles.content}>
        {/* LEAGUE HEADER CARD */}
        {group && (
          <Card style={styles.headerCard}>
            <View style={styles.headerRow}>
              <View>
                <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary }]}>
                  League Invite Code
                </Text>
                <TouchableOpacity onPress={handleShareCode} activeOpacity={0.7} style={styles.codeBadge}>
                  <Text style={[styles.codeText, theme.typography.bodyLarge, { color: theme.colors.primary }]}>
                    {group.inviteCode}
                  </Text>
                  <Icon name="copy-outline" size={16} color={theme.colors.primary} style={{ marginLeft: 6 }} />
                </TouchableOpacity>
              </View>
              
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary }]}>
                  Your Membership Role
                </Text>
                <View style={[styles.roleBadge, { backgroundColor: userRole === 'ADMIN' ? theme.colors.primaryLight : (theme.dark ? '#334155' : '#f1f5f9'), marginTop: 4 }]}>
                  <Text style={[theme.typography.caption, { color: userRole === 'ADMIN' ? theme.colors.primary : theme.colors.textSecondary, fontWeight: '600' }]}>
                    {userRole}
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        )}

        {/* TAB CONTROLS */}
        <View style={[styles.tabBar, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'events' && { borderBottomColor: theme.colors.primary, borderBottomWidth: 2 },
            ]}
            onPress={() => setActiveTab('events')}
            activeOpacity={0.7}
          >
            <Text style={[
              theme.typography.bodyMedium,
              {
                color: activeTab === 'events' ? theme.colors.primary : theme.colors.textSecondary,
                fontWeight: '600',
                paddingVertical: 12,
              }
            ]}>
              Events ({events.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'leaderboard' && { borderBottomColor: theme.colors.primary, borderBottomWidth: 2 },
            ]}
            onPress={() => setActiveTab('leaderboard')}
            activeOpacity={0.7}
          >
            <Text style={[
              theme.typography.bodyMedium,
              {
                color: activeTab === 'leaderboard' ? theme.colors.primary : theme.colors.textSecondary,
                fontWeight: '600',
                paddingVertical: 12,
              }
            ]}>
              Leaderboard
            </Text>
          </TouchableOpacity>
        </View>

        {/* DATA LIST */}
        {activeTab === 'events' && userRole === 'ADMIN' && (
          <Button
            title="Create Event"
            onPress={() => navigation.navigate('CreateEvent', { groupId })}
            variant="outline"
            style={{ marginBottom: 12 }}
          />
        )}

        {activeTab === 'events' ? (
          <FlatList
            data={events}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            renderItem={renderEventItem}
            refreshing={false}
            onRefresh={handleRefresh}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Icon name="calendar-outline" size={40} color={theme.colors.textMuted} />
                <Text style={[theme.typography.bodyMedium, { color: theme.colors.textSecondary, marginTop: 12, textAlign: 'center' }]}>
                  No events created in this league yet.
                </Text>
              </View>
            }
          />
        ) : (
          <FlatList
            data={rankings}
            keyExtractor={(item) => item.userId}
            contentContainerStyle={[styles.listContent, { paddingHorizontal: 12 }]}
            renderItem={renderRankItem}
            refreshing={false}
            onRefresh={handleRefresh}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Icon name="ribbon-outline" size={40} color={theme.colors.textMuted} />
                <Text style={[theme.typography.bodyMedium, { color: theme.colors.textSecondary, marginTop: 12, textAlign: 'center' }]}>
                  No rankings computed yet.
                </Text>
              </View>
            }
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  shareIcon: {
    padding: 4,
  },
  headerCard: {
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  codeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  codeText: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  roleBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  tabBar: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  eventCard: {
    marginVertical: 6,
  },
  eventRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eventInfo: {
    flex: 1,
    marginRight: 16,
  },
  badgeContainer: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 10,
    letterSpacing: 0.5,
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
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 48,
  },
});
