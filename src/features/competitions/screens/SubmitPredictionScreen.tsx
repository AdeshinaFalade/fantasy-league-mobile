import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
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

const evaluateCondition = (condition: string, value: number, threshold: number): boolean => {
  switch (condition) {
    case 'GT': return value > threshold;
    case 'LT': return value < threshold;
    case 'EQ': return value === threshold;
    case 'GTE': return value >= threshold;
    case 'LTE': return value <= threshold;
    case 'NEQ': return value !== threshold;
    default: return false;
  }
};

export const SubmitPredictionScreen = ({ route, navigation }: any) => {
  const theme = useTheme();
  const { eventId, groupId } = route.params || {};

  const {
    event,
    rules,
    existingPrediction,
    isLoading,
    error,
    refetch,
    submitPrediction,
    isSubmitting,
  } = useEventPrediction(eventId, groupId);

  const [selections, setSelections] = useState<Record<string, 'yes' | 'no' | 'none'>>({});

  useEffect(() => {
    if (existingPrediction?.selections) {
      const initialSelections: Record<string, 'yes' | 'no' | 'none'> = {};
      rules.forEach((rule) => {
        initialSelections[rule.id] = 'none';
      });
      existingPrediction.selections.forEach((sel) => {
        initialSelections[sel.ruleId] = sel.value ? 'yes' : 'no';
      });
      setSelections(initialSelections);
    } else if (rules.length > 0) {
      const initialSelections: Record<string, 'yes' | 'no' | 'none'> = {};
      rules.forEach((rule) => {
        initialSelections[rule.id] = 'none';
      });
      setSelections(initialSelections);
    }
  }, [rules, existingPrediction]);

  const selectOption = (ruleId: string, option: 'yes' | 'no' | 'none') => {
    setSelections((prev) => ({
      ...prev,
      [ruleId]: option,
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
    const selectionsArray = Object.entries(selections)
      .filter(([_, value]) => value !== 'none')
      .map(([ruleId, value]) => ({
        ruleId,
        value: value === 'yes',
      }));

    try {
      await submitPrediction({
        eventId,
        groupId,
        selections: selectionsArray,
      });
      Alert.alert('Success', 'Your predictions have been saved!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (err: any) {
      Alert.alert('Submission Failed', err.message || 'Could not save predictions');
    }
  };

  const isEventOpen = event?.status === 'OPEN';

  const renderRuleItem = ({ item }: { item: any }) => {
    const userChoice = selections[item.id] || 'none';
    
    // Evaluate completed result info
    const resultObj = event?.results?.[0];
    const actualValue = resultObj?.payload?.[item.player]?.[item.metric];
    
    let conditionMet: boolean | null = null;
    if (actualValue !== undefined && actualValue !== null) {
      conditionMet = evaluateCondition(item.condition, Number(actualValue), Number(item.threshold));
    }

    const hasPredicted = userChoice !== 'none';
    const choiceBool = userChoice === 'yes';
    const isCorrect = hasPredicted && conditionMet !== null && choiceBool === conditionMet;
    const isIncorrect = hasPredicted && conditionMet !== null && choiceBool !== conditionMet;
    const isPassed = !hasPredicted && conditionMet !== null;

    return (
      <Card style={styles.ruleCard}>
        <View style={styles.ruleColumn}>
          <View style={styles.ruleHeader}>
            <Text style={[theme.typography.bodyLarge, { color: theme.colors.text, fontWeight: '600', flex: 1 }]}>
              Will {item.player} get {item.metric} {formatCondition(item.condition)} {item.threshold}?
            </Text>
            <Text style={[theme.typography.bodyLarge, { color: theme.colors.primary, fontWeight: '700', marginLeft: 8 }]}>
              +{item.score} pts
            </Text>
          </View>

          {/* Predict Selector for OPEN Events */}
          {isEventOpen ? (
            <View style={styles.optionsRow}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => selectOption(item.id, 'yes')}
                style={[
                  styles.optionButton,
                  { borderColor: theme.colors.border },
                  userChoice === 'yes' && {
                    backgroundColor: theme.colors.success + '20',
                    borderColor: theme.colors.success,
                  },
                ]}
              >
                <Text
                  style={[
                    theme.typography.bodyMedium,
                    {
                      color: userChoice === 'yes' ? theme.colors.success : theme.colors.textSecondary,
                      fontWeight: '700',
                    },
                  ]}
                >
                  YES
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => selectOption(item.id, 'no')}
                style={[
                  styles.optionButton,
                  { borderColor: theme.colors.border },
                  userChoice === 'no' && {
                    backgroundColor: theme.colors.error + '20',
                    borderColor: theme.colors.error,
                  },
                ]}
              >
                <Text
                  style={[
                    theme.typography.bodyMedium,
                    {
                      color: userChoice === 'no' ? theme.colors.error : theme.colors.textSecondary,
                      fontWeight: '700',
                    },
                  ]}
                >
                  NO
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => selectOption(item.id, 'none')}
                style={[
                  styles.optionButton,
                  { borderColor: theme.colors.border },
                  userChoice === 'none' && {
                    backgroundColor: theme.dark ? '#334155' : '#e2e8f0',
                    borderColor: theme.colors.textSecondary,
                  },
                ]}
              >
                <Text
                  style={[
                    theme.typography.bodyMedium,
                    {
                      color: userChoice === 'none' ? theme.colors.text : theme.colors.textSecondary,
                      fontWeight: '700',
                    },
                  ]}
                >
                  NO VOTE
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            /* Read-Only & Outcomes for Closed/Completed Events */
            <View style={[styles.resultsContainer, { borderTopColor: theme.colors.border }]}>
              <View style={styles.resultsRow}>
                <Text style={[theme.typography.caption, { color: theme.colors.textMuted }]}>
                  Your Prediction:
                </Text>
                <Text
                  style={[
                    theme.typography.bodyMedium,
                    {
                      fontWeight: '700',
                      color:
                        userChoice === 'yes' ? theme.colors.success :
                        userChoice === 'no' ? theme.colors.error :
                        theme.colors.textSecondary,
                    },
                  ]}
                >
                  {userChoice === 'yes' ? 'YES' : userChoice === 'no' ? 'NO' : 'NO VOTE (Passed)'}
                </Text>
              </View>

              {actualValue !== undefined && actualValue !== null ? (
                <View style={styles.resultsRow}>
                  <Text style={[theme.typography.caption, { color: theme.colors.textMuted }]}>
                    Actual Outcome:
                  </Text>
                  <Text style={[theme.typography.bodyMedium, { color: theme.colors.text, fontWeight: '700' }]}>
                    {actualValue} ({conditionMet ? 'Yes' : 'No'})
                  </Text>
                </View>
              ) : (
                <View style={styles.resultsRow}>
                  <Text style={[theme.typography.caption, { color: theme.colors.textMuted }]}>
                    Actual Outcome:
                  </Text>
                  <Text style={[theme.typography.bodyMedium, { color: theme.colors.textSecondary, fontStyle: 'italic' }]}>
                    Pending Result
                  </Text>
                </View>
              )}

              {conditionMet !== null && (
                <View style={styles.statusRow}>
                  {isCorrect ? (
                    <View style={[styles.resultBadge, { backgroundColor: theme.colors.success + '20', borderColor: theme.colors.success }]}>
                      <Text style={[theme.typography.caption, { color: theme.colors.success, fontWeight: '700' }]}>
                        ✅ Correct (+{item.score} pts)
                      </Text>
                    </View>
                  ) : isIncorrect ? (
                    <View style={[styles.resultBadge, { backgroundColor: theme.colors.error + '20', borderColor: theme.colors.error }]}>
                      <Text style={[theme.typography.caption, { color: theme.colors.error, fontWeight: '700' }]}>
                        ❌ Incorrect (0 pts)
                      </Text>
                    </View>
                  ) : (
                    <View style={[styles.resultBadge, { backgroundColor: theme.dark ? '#334155' : '#f1f5f9', borderColor: theme.colors.border }]}>
                      <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, fontWeight: '700' }]}>
                        ➖ Passed (0 pts)
                      </Text>
                    </View>
                  )}
                </View>
              )}
            </View>
          )}
        </View>
      </Card>
    );
  };

  if (isLoading) {
    return <LoadingView message="Loading event details..." />;
  }

  if (error) {
    return <ErrorView message={error.message} onRetry={refetch} />;
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <AppBar
        title={event?.name || 'Event Predictions'}
        showBackButton
        onBackPress={() => {
          if (navigation.canGoBack()) {
            navigation.goBack();
          } else {
            navigation.replace('Main');
          }
        }}
      />
      
      <View style={styles.content}>
        {isEventOpen && existingPrediction && (
          <View style={[styles.infoBanner, { backgroundColor: theme.colors.primaryLight }]}>
            <Icon name="information-circle-outline" size={18} color={theme.colors.primary} />
            <Text style={[styles.infoText, theme.typography.bodySmall, { color: theme.colors.primary }]}>
              You already submitted predictions. Re-saving will overwrite them.
            </Text>
          </View>
        )}

        {!isEventOpen && (
          <View style={[styles.infoBanner, { backgroundColor: theme.dark ? '#334155' : '#f1f5f9' }]}>
            <Icon name="lock-closed-outline" size={18} color={theme.colors.textSecondary} />
            <Text style={[styles.infoText, theme.typography.bodySmall, { color: theme.colors.textSecondary }]}>
              Predictions are {event?.status?.toLowerCase() || 'closed'} for this event.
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
                No scoring rules defined for this event yet.
              </Text>
            </View>
          }
        />

        {isEventOpen && rules.length > 0 && (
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
  ruleColumn: {
    flexDirection: 'column',
  },
  ruleHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  optionButton: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultsContainer: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
  },
  resultsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  statusRow: {
    marginTop: 4,
    alignItems: 'flex-end',
  },
  resultBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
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
