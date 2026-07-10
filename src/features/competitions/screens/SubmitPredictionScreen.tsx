import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Switch,
  Alert,
} from 'react-native';
import { useTheme } from '../../../hooks/useTheme';
import { useEventPrediction } from '../hooks/useCompetitions';
import { AppBar } from '../../../components/AppBar';
import { LoadingView } from '../../../components/LoadingView';
import { ErrorView } from '../../../components/ErrorView';
import { Button } from '../../../components/Button';
import { Card } from '../../../components/Card';
import Icon from 'react-native-vector-icons/Ionicons';

export const SubmitPredictionScreen = ({ route, navigation }: any) => {
  const theme = useTheme();
  const { eventId, groupId } = route.params || {};

  const {
    rules,
    existingPrediction,
    isLoading,
    error,
    refetch,
    submitPrediction,
    isSubmitting,
  } = useEventPrediction(eventId, groupId);

  const [selections, setSelections] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (existingPrediction?.selections) {
      const initialSelections: Record<string, boolean> = {};
      existingPrediction.selections.forEach((sel) => {
        initialSelections[sel.ruleId] = sel.value;
      });
      setSelections(initialSelections);
    } else if (rules.length > 0) {
      const initialSelections: Record<string, boolean> = {};
      rules.forEach((rule) => {
        initialSelections[rule.id] = false;
      });
      setSelections(initialSelections);
    }
  }, [rules, existingPrediction]);

  const toggleSelection = (ruleId: string) => {
    setSelections((prev) => ({
      ...prev,
      [ruleId]: !prev[ruleId],
    }));
  };

  const formatCondition = (condition: string) => {
    switch (condition) {
      case 'GT': return '>';
      case 'LT': return '<';
      case 'EQ': return '=';
      case 'GTE': return '>=';
      case 'LTE': return '<=';
      case 'NEQ': return '!=';
      default: return condition;
    }
  };

  const handleSubmit = async () => {
    const selectionsArray = Object.entries(selections).map(([ruleId, value]) => ({
      ruleId,
      value,
    }));

    try {
      await submitPrediction({
        eventId,
        groupId,
        selections: selectionsArray,
      });
      Alert.alert('Success', 'Your predictions have been submitted!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (err: any) {
      Alert.alert('Submission Failed', err.message || 'Could not save predictions');
    }
  };

  const renderRuleItem = ({ item }: { item: any }) => {
    const isSelected = !!selections[item.id];
    
    return (
      <Card style={styles.ruleCard}>
        <View style={styles.ruleRow}>
          <View style={styles.ruleContent}>
            <Text style={[theme.typography.bodyLarge, { color: theme.colors.text, fontWeight: '600' }]}>
              Will {item.player} get {item.metric} {formatCondition(item.condition)} {item.threshold}?
            </Text>
            <View style={styles.pointsBadge}>
              <Icon name="ribbon-outline" size={14} color={theme.colors.primary} />
              <Text style={[theme.typography.caption, { color: theme.colors.primary, fontWeight: '700', marginLeft: 4 }]}>
                Worth {item.score} points
              </Text>
            </View>
          </View>
          
          <View style={styles.switchContainer}>
            <Text style={[
              styles.switchLabel,
              theme.typography.bodyMedium,
              { color: isSelected ? theme.colors.success : theme.colors.textSecondary, fontWeight: '700' }
            ]}>
              {isSelected ? 'YES' : 'NO'}
            </Text>
            <Switch
              value={isSelected}
              onValueChange={() => toggleSelection(item.id)}
              trackColor={{ false: theme.colors.border, true: theme.colors.success + '40' }}
              thumbColor={isSelected ? theme.colors.success : (theme.dark ? '#64748b' : '#cbd5e1')}
            />
          </View>
        </View>
      </Card>
    );
  };

  if (isLoading) {
    return <LoadingView message="Loading event rules..." />;
  }

  if (error) {
    return <ErrorView message={error.message} onRetry={refetch} />;
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <AppBar
        title="Submit Prediction"
        showBackButton
        onBackPress={() => navigation.goBack()}
      />
      
      <View style={styles.content}>
        {existingPrediction && (
          <View style={[styles.infoBanner, { backgroundColor: theme.colors.primaryLight }]}>
            <Icon name="information-circle-outline" size={18} color={theme.colors.primary} />
            <Text style={[styles.infoText, theme.typography.bodySmall, { color: theme.colors.primary }]}>
              You already submitted predictions. Re-saving will overwrite them.
            </Text>
          </View>
        )}

        <FlatList
          data={rules}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={renderRuleItem}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Icon name="close-circle-outline" size={40} color={theme.colors.textMuted} />
              <Text style={[theme.typography.bodyMedium, { color: theme.colors.textSecondary, marginTop: 12, textAlign: 'center' }]}>
                No active scoring rules defined for this event.
              </Text>
            </View>
          }
        />

        {rules.length > 0 && (
          <View style={[styles.footer, { borderTopColor: theme.colors.border }]}>
            <Button
              title="Save Predictions"
              onPress={handleSubmit}
              loading={isSubmitting}
              style={styles.submitBtn}
            />
          </View>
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
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 8,
  },
  infoText: {
    marginLeft: 8,
    fontWeight: '500',
    flex: 1,
  },
  listContent: {
    padding: 16,
    flexGrow: 1,
  },
  ruleCard: {
    marginVertical: 6,
  },
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ruleContent: {
    flex: 1,
    marginRight: 16,
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  switchContainer: {
    alignItems: 'center',
  },
  switchLabel: {
    marginBottom: 4,
    fontSize: 10,
    letterSpacing: 0.5,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 48,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
  },
  submitBtn: {
    width: '100%',
  },
});
