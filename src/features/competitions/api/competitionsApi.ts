import { apiClient } from '../../../services/apiClient';
import {
  Group,
  CreateGroupDto,
  JoinGroupDto,
  Event,
  Rule,
  Prediction,
  CreatePredictionDto,
} from '../types';

export const competitionsApi = {
  groups: {
    list: async (): Promise<Array<Group & { role?: string | null }>> => {
      const response = await apiClient.get<Array<Group & { role?: string | null }>>('/groups');
      return response.data;
    },
    
    create: async (dto: CreateGroupDto): Promise<Group> => {
      const response = await apiClient.post<Group>('/groups', dto);
      return response.data;
    },
    
    join: async (dto: JoinGroupDto): Promise<void> => {
      await apiClient.post('/groups/join', dto);
    },
    
    byId: async (id: string): Promise<Group> => {
      const response = await apiClient.get<Group>(`/groups/${id}`);
      return response.data;
    },
  },
  
  events: {
    byGroup: async (groupId: string): Promise<Event[]> => {
      const response = await apiClient.get<Event[]>(`/events/group/${groupId}`);
      return response.data;
    },
    
    byId: async (id: string): Promise<Event> => {
      const response = await apiClient.get<Event>(`/events/${id}`);
      return response.data;
    },

    create: async (dto: { groupId: string; name: string; description?: string; startsAt: string }): Promise<Event> => {
      const response = await apiClient.post<Event>('/events', dto);
      return response.data;
    },
  },
  
  rules: {
    byEvent: async (eventId: string): Promise<Rule[]> => {
      const response = await apiClient.get<Rule[]>(`/rules/event/${eventId}`);
      return response.data;
    },
  },
  
  predictions: {
    create: async (dto: CreatePredictionDto): Promise<void> => {
      await apiClient.post('/predictions', dto);
    },
    
    byEvent: async (eventId: string): Promise<Prediction[]> => {
      const response = await apiClient.get<Prediction[]>(`/predictions/event/${eventId}`);
      return response.data;
    },
    
    mine: async (): Promise<Prediction[]> => {
      const response = await apiClient.get<Prediction[]>('/predictions/me');
      return response.data;
    },
  },
};
