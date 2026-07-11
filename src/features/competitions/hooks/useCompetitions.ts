import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { competitionsApi } from '../api/competitionsApi';
import { CreateGroupDto, JoinGroupDto, CreatePredictionDto } from '../types';

export const queryKeys = {
  groups: ['groups'] as const,
  groupDetails: (id: string) => ['groups', id] as const,
  groupEvents: (groupId: string) => ['events', 'group', groupId] as const,
  eventDetails: (id: string) => ['events', id] as const,
  eventRules: (eventId: string) => ['rules', 'event', eventId] as const,
  myPredictions: ['predictions', 'me'] as const,
  eventPredictions: (eventId: string) => ['predictions', 'event', eventId] as const,
};

export const useGroups = () => {
  const queryClient = useQueryClient();

  const groupsQuery = useQuery({
    queryKey: queryKeys.groups,
    queryFn: competitionsApi.groups.list,
  });

  const createGroupMutation = useMutation({
    mutationFn: (dto: CreateGroupDto) => competitionsApi.groups.create(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.groups });
    },
  });

  const joinGroupMutation = useMutation({
    mutationFn: (dto: JoinGroupDto) => competitionsApi.groups.join(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.groups });
    },
  });

  return {
    groups: groupsQuery.data ?? [],
    isLoading: groupsQuery.isLoading,
    isRefetching: groupsQuery.isRefetching,
    error: groupsQuery.error,
    refetch: groupsQuery.refetch,
    
    createGroup: createGroupMutation.mutateAsync,
    isCreating: createGroupMutation.isPending,
    
    joinGroup: joinGroupMutation.mutateAsync,
    isJoining: joinGroupMutation.isPending,
  };
};

export const useGroupDetails = (groupId: string) => {
  const queryClient = useQueryClient();

  const groupQuery = useQuery({
    queryKey: queryKeys.groupDetails(groupId),
    queryFn: () => competitionsApi.groups.byId(groupId),
    enabled: !!groupId,
  });

  const eventsQuery = useQuery({
    queryKey: queryKeys.groupEvents(groupId),
    queryFn: () => competitionsApi.events.byGroup(groupId),
    enabled: !!groupId,
  });

  const createEventMutation = useMutation({
    mutationFn: (dto: { groupId: string; name: string; description?: string; startsAt: string }) =>
      competitionsApi.events.create(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.groupEvents(groupId) });
    },
  });

  return {
    group: groupQuery.data,
    events: eventsQuery.data ?? [],
    isLoading: groupQuery.isLoading || eventsQuery.isLoading,
    error: groupQuery.error || eventsQuery.error,
    createEvent: createEventMutation.mutateAsync,
    isCreatingEvent: createEventMutation.isPending,
    refetch: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.groupDetails(groupId) }),
        queryClient.invalidateQueries({ queryKey: queryKeys.groupEvents(groupId) }),
      ]);
    },
  };
};

export const useEventPrediction = (eventId: string, groupId: string) => {
  const queryClient = useQueryClient();

  const eventQuery = useQuery({
    queryKey: queryKeys.eventDetails(eventId),
    queryFn: () => competitionsApi.events.byId(eventId),
    enabled: !!eventId,
  });

  const rulesQuery = useQuery({
    queryKey: queryKeys.eventRules(eventId),
    queryFn: () => competitionsApi.rules.byEvent(eventId),
    enabled: !!eventId,
  });

  const myPredictionsQuery = useQuery({
    queryKey: queryKeys.myPredictions,
    queryFn: competitionsApi.predictions.mine,
  });

  const submitPredictionMutation = useMutation({
    mutationFn: (dto: CreatePredictionDto) => competitionsApi.predictions.create(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.myPredictions });
      queryClient.invalidateQueries({ queryKey: queryKeys.eventPredictions(eventId) });
    },
  });

  const existingPrediction = myPredictionsQuery.data?.find((p) => p.eventId === eventId);

  return {
    event: eventQuery.data,
    rules: rulesQuery.data ?? [],
    existingPrediction,
    isLoading: eventQuery.isLoading || rulesQuery.isLoading || myPredictionsQuery.isLoading,
    error: eventQuery.error || rulesQuery.error || myPredictionsQuery.error,
    refetch: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.eventDetails(eventId) }),
        queryClient.invalidateQueries({ queryKey: queryKeys.eventRules(eventId) }),
        queryClient.invalidateQueries({ queryKey: queryKeys.myPredictions }),
      ]);
    },
    
    submitPrediction: submitPredictionMutation.mutateAsync,
    isSubmitting: submitPredictionMutation.isPending,
  };
};
