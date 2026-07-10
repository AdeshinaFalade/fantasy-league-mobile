import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../../hooks/useTheme';
import { AppBar } from '../../../components/AppBar';

export const SubmitPredictionScreen = ({ route, navigation }: any) => {
  const theme = useTheme();
  const { eventId, groupId } = route.params || {};

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <AppBar
        title="Submit Prediction"
        showBackButton
        onBackPress={() => navigation.goBack()}
      />
      <View style={styles.content}>
        <Text style={[theme.typography.h2, { color: theme.colors.text }]}>Prediction for Event {eventId}</Text>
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
    justifyContent: 'center',
    alignItems: 'center',
  },
});
