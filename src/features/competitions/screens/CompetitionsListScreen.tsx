import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { useTheme } from '../../../hooks/useTheme';
import { useGroups } from '../hooks/useCompetitions';
import { CompetitionCard } from '../components/CompetitionCard';
import { LoadingView } from '../../../components/LoadingView';
import { EmptyState } from '../../../components/EmptyState';
import { AppBar } from '../../../components/AppBar';
import { TextField } from '../../../components/TextField';

export const CompetitionsListScreen = ({ navigation }: any) => {
  const theme = useTheme();
  const { groups, isLoading, isRefetching, refetch } = useGroups();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGroups = groups.filter((g) =>
    g.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading && !isRefetching) {
    return <LoadingView message="Loading competitions..." />;
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <AppBar title="My Competitions" />
      
      <View style={styles.searchContainer}>
        <TextField
          placeholder="Search leagues..."
          iconName="search-outline"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <FlatList
        data={filteredGroups}
        keyExtractor={(item) => item.id}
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
            title={searchQuery ? "No matches found" : "No competitions joined"}
            description={searchQuery ? "Try searching for a different league name." : "Join or create a league from the Dashboard."}
            iconName="search-outline"
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    padding: 16,
  },
  listContent: {
    paddingHorizontal: 16,
    flexGrow: 1,
  },
});
