import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  TouchableOpacity,
  Modal,
  FlatList,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as zod from 'zod';
import { useTheme } from '../../../hooks/useTheme';
import { useGroupDetails } from '../hooks/useCompetitions';
import { AppBar } from '../../../components/AppBar';
import { TextField } from '../../../components/TextField';
import { Button } from '../../../components/Button';
import Icon from 'react-native-vector-icons/Ionicons';
import dayjs from 'dayjs';

const eventSchema = zod.object({
  name: zod.string().min(1, 'Please enter an event name'),
  description: zod.string().optional(),
  startsAt: zod.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Please select a valid start date and time',
  }),
});

type EventFormData = zod.infer<typeof eventSchema>;

interface DateTimeSelectorProps {
  value: string;
  onChange: (val: string) => void;
  error?: string;
}

const DateTimeSelector = ({ value, onChange, error }: DateTimeSelectorProps) => {
  const theme = useTheme();
  const [modalVisible, setModalVisible] = useState(false);

  // Parse current value
  const currentDateTime = dayjs(value || Date.now());
  const [selectedDate, setSelectedDate] = useState<dayjs.Dayjs>(currentDateTime.startOf('day'));
  const [selectedHour, setSelectedHour] = useState<number>(() => {
    const rawHour = currentDateTime.hour();
    if (rawHour === 0) return 12;
    if (rawHour > 12) return rawHour - 12;
    return rawHour;
  });
  const [selectedMinute, setSelectedMinute] = useState<number>(() => {
    // Round to nearest 5 min
    return Math.round(currentDateTime.minute() / 5) * 5 % 60;
  });
  const [selectedPeriod, setSelectedPeriod] = useState<'AM' | 'PM'>(() => {
    return currentDateTime.hour() >= 12 ? 'PM' : 'AM';
  });

  // Next 14 days generator
  const days = React.useMemo(() => {
    const dates = [];
    for (let i = 0; i < 14; i++) {
      dates.push(dayjs().add(i, 'day'));
    }
    return dates;
  }, []);

  const hours = Array.from({ length: 12 }, (_, i) => i + 1);
  const minutes = Array.from({ length: 12 }, (_, i) => i * 5); // 0, 5, 10, ... 55

  // Apply selection changes to parent state
  const handleConfirm = () => {
    let adjustedHour = selectedHour;
    if (selectedPeriod === 'PM' && selectedHour < 12) {
      adjustedHour += 12;
    } else if (selectedPeriod === 'AM' && selectedHour === 12) {
      adjustedHour = 0;
    }

    const newDateTime = selectedDate
      .hour(adjustedHour)
      .minute(selectedMinute)
      .second(0)
      .millisecond(0);

    onChange(newDateTime.toISOString());
    setModalVisible(false);
  };

  const formattedDisplay = currentDateTime.format('dddd, MMMM D, YYYY [at] h:mm A');

  return (
    <View style={styles.selectorContainer}>
      <Text style={[theme.typography.bodyMedium, { color: theme.colors.textSecondary, marginBottom: 8, fontWeight: '600' }]}>
        Starts At
      </Text>

      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => setModalVisible(true)}
        style={[
          styles.selectorTrigger,
          {
            backgroundColor: theme.colors.surface,
            borderColor: error ? theme.colors.error : theme.colors.border,
          },
        ]}
      >
        <Icon name="calendar-outline" size={20} color={theme.colors.primary} />
        <Text style={[theme.typography.bodyMedium, { color: theme.colors.text, marginLeft: 12, flex: 1 }]}>
          {formattedDisplay}
        </Text>
        <Icon name="chevron-down" size={16} color={theme.colors.textSecondary} />
      </TouchableOpacity>

      {error ? (
        <Text style={[theme.typography.caption, { color: theme.colors.error, marginTop: 4 }]}>
          {error}
        </Text>
      ) : null}

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
            <View style={styles.modalHeader}>
              <Text style={[theme.typography.h3, { color: theme.colors.text }]}>
                Select Start Time
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Icon name="close" size={24} color={theme.colors.text} />
              </TouchableOpacity>
            </View>

            <View style={{ paddingBottom: 24 }}>
              {/* DATE ROW */}
              <Text style={[theme.typography.bodySmall, { color: theme.colors.textMuted, marginVertical: 8 }]}>
                SELECT DATE
              </Text>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={days}
                keyExtractor={(item) => item.format('YYYY-MM-DD')}
                contentContainerStyle={{ gap: 8, paddingVertical: 4 }}
                renderItem={({ item }) => {
                  const isSelected = item.isSame(selectedDate, 'day');
                  return (
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => setSelectedDate(item.startOf('day'))}
                      style={[
                        styles.dateCard,
                        { borderColor: theme.colors.border },
                        isSelected && {
                          backgroundColor: theme.colors.primaryLight,
                          borderColor: theme.colors.primary,
                        },
                      ]}
                    >
                      <Text style={[theme.typography.caption, { color: isSelected ? theme.colors.primary : theme.colors.textSecondary }]}>
                        {item.format('ddd')}
                      </Text>
                      <Text style={[theme.typography.bodyLarge, { color: isSelected ? theme.colors.primary : theme.colors.text, fontWeight: '700', marginVertical: 2 }]}>
                        {item.format('D')}
                      </Text>
                      <Text style={[theme.typography.caption, { color: isSelected ? theme.colors.primary : theme.colors.textMuted }]}>
                        {item.format('MMM')}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
              />

              {/* TIME COLUMNS */}
              <Text style={[theme.typography.bodySmall, { color: theme.colors.textMuted, marginTop: 20, marginBottom: 8 }]}>
                SELECT TIME
              </Text>
              
              <View style={styles.timePickerContainer}>
                {/* HOUR */}
                <View style={styles.timeColumn}>
                  <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginBottom: 6 }]}>Hour</Text>
                  <FlatList
                    style={{ maxHeight: 120 }}
                    data={hours}
                    keyExtractor={(item) => String(item)}
                    renderItem={({ item }) => {
                      const isSelected = item === selectedHour;
                      return (
                        <TouchableOpacity
                          onPress={() => setSelectedHour(item)}
                          style={[styles.timeItem, isSelected && { backgroundColor: theme.colors.primary + '20' }]}
                        >
                          <Text style={[theme.typography.bodyMedium, { color: isSelected ? theme.colors.primary : theme.colors.text, fontWeight: isSelected ? '700' : '400' }]}>
                            {item}
                          </Text>
                        </TouchableOpacity>
                      );
                    }}
                  />
                </View>

                {/* MINUTE */}
                <View style={styles.timeColumn}>
                  <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginBottom: 6 }]}>Min</Text>
                  <FlatList
                    style={{ maxHeight: 120 }}
                    data={minutes}
                    keyExtractor={(item) => String(item)}
                    renderItem={({ item }) => {
                      const isSelected = item === selectedMinute;
                      return (
                        <TouchableOpacity
                          onPress={() => setSelectedMinute(item)}
                          style={[styles.timeItem, isSelected && { backgroundColor: theme.colors.primary + '20' }]}
                        >
                          <Text style={[theme.typography.bodyMedium, { color: isSelected ? theme.colors.primary : theme.colors.text, fontWeight: isSelected ? '700' : '400' }]}>
                            {String(item).padStart(2, '0')}
                          </Text>
                        </TouchableOpacity>
                      );
                    }}
                  />
                </View>

                {/* PERIOD */}
                <View style={[styles.timeColumn, { flex: 0.6 }]}>
                  <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginBottom: 6 }]}>Period</Text>
                  <TouchableOpacity
                    onPress={() => setSelectedPeriod('AM')}
                    style={[styles.timeItem, selectedPeriod === 'AM' && { backgroundColor: theme.colors.primary + '20' }]}
                  >
                    <Text style={[theme.typography.bodyMedium, { color: selectedPeriod === 'AM' ? theme.colors.primary : theme.colors.text, fontWeight: selectedPeriod === 'AM' ? '700' : '400' }]}>
                      AM
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setSelectedPeriod('PM')}
                    style={[styles.timeItem, selectedPeriod === 'PM' && { backgroundColor: theme.colors.primary + '20' }]}
                  >
                    <Text style={[theme.typography.bodyMedium, { color: selectedPeriod === 'PM' ? theme.colors.primary : theme.colors.text, fontWeight: selectedPeriod === 'PM' ? '700' : '400' }]}>
                      PM
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* ACTION */}
              <Button
                title="Confirm Date & Time"
                onPress={handleConfirm}
                style={{ marginTop: 24 }}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export const CreateEventScreen = ({ route, navigation }: any) => {
  const theme = useTheme();
  const { groupId } = route.params || {};
  const { createEvent, isCreatingEvent } = useGroupDetails(groupId);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<EventFormData>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      name: '',
      description: '',
      startsAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // defaults to tomorrow
    },
  });

  const onSubmit = async (data: EventFormData) => {
    setErrorMessage(null);
    try {
      await createEvent({
        groupId,
        name: data.name,
        description: data.description,
        startsAt: data.startsAt,
      });
      Alert.alert('Success', 'Event created successfully!', [
        {
          text: 'OK',
          onPress: () => {
            if (navigation.canGoBack()) {
              navigation.goBack();
            } else {
              navigation.replace('Main');
            }
          },
        },
      ]);
    } catch (error: any) {
      setErrorMessage(error.message || 'Failed to create event');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <AppBar
        title="Create Event"
        showBackButton
        onBackPress={() => {
          if (navigation.canGoBack()) {
            navigation.goBack();
          } else {
            navigation.replace('Main');
          }
        }}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: 8 }]}>
            New League Event
          </Text>
          <Text style={[theme.typography.bodyMedium, { color: theme.colors.textSecondary, marginBottom: 24 }]}>
            Create an event where league members can submit predictions.
          </Text>

          {errorMessage && (
            <View style={[styles.errorContainer, { backgroundColor: theme.colors.error + '10', borderColor: theme.colors.error }]}>
              <Text style={[theme.typography.bodySmall, { color: theme.colors.error }]}>
                {errorMessage}
              </Text>
            </View>
          )}

          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, value } }) => (
              <TextField
                label="Event Name"
                placeholder="e.g. Game 3 Predictions, Week 10 Matchup"
                value={value}
                onChangeText={onChange}
                error={errors.name?.message}
                style={styles.inputField}
              />
            )}
          />

          <Controller
            control={control}
            name="description"
            render={({ field: { onChange, value } }) => (
              <TextField
                label="Description (Optional)"
                placeholder="Describe what members are predicting on"
                value={value}
                onChangeText={onChange}
                error={errors.description?.message}
                multiline
                numberOfLines={3}
                style={styles.inputField}
              />
            )}
          />

          <Controller
            control={control}
            name="startsAt"
            render={({ field: { onChange, value } }) => (
              <DateTimeSelector
                value={value}
                onChange={onChange}
                error={errors.startsAt?.message}
              />
            )}
          />

          <Button
            title="Create Event"
            onPress={handleSubmit(onSubmit)}
            loading={isCreatingEvent}
            style={styles.submitBtn}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 48,
  },
  errorContainer: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
  inputField: {
    marginBottom: 16,
  },
  submitBtn: {
    marginTop: 24,
    width: '100%',
  },
  selectorContainer: {
    marginBottom: 20,
  },
  selectorTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  dateCard: {
    width: 65,
    height: 80,
    borderWidth: 1,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timePickerContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  timeColumn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
  },
  timeItem: {
    width: '100%',
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 6,
    marginVertical: 1,
  },
});
