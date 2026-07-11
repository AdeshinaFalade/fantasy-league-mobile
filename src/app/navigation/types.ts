import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: { email?: string } | undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Competitions: undefined;
  Leaderboard: { groupId?: string } | undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
  
  // Secondary screens pushed on root stack
  CompetitionDetails: { id: string; name?: string };
  EventDetails: { id: string; name?: string };
  SubmitPrediction: { eventId: string; groupId: string };
  
  // Create / Join Competition flows
  CreateCompetition: undefined;
  JoinCompetition: undefined;
  CreateEvent: { groupId: string };
};

// Declaring global types so useNavigation is automatically typed
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
