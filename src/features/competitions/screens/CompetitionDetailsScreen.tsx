import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../../hooks/useTheme';
import { AppBar } from '../../../components/AppBar';

export const CompetitionDetailsScreen = ({ route, navigation }: any) => {
  const theme = useTheme();
  const { id, name } = route.params || {};

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <AppBar
        title={name || 'Competition Details'}
        showBackButton
        onBackPress={() => navigation.goBack()}
      />
      <View style={styles.content}>
        <Text style={[theme.typography.h2, { color: theme.colors.text }]}>Details for {name || id}</Text>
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
