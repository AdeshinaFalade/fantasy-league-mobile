# Memory — React Native Mobile Client Implementation

Last updated: 2026-07-10T20:37:00+01:00

## What was built

- **Project Init**: Initialized React Native TypeScript CLI project.
- **Configuration & Native Flavors**:
  - Added `.env.development`, `.env.staging`, and `.env.production` files.
  - Configured `react-native-config` and configured three product flavors (`development`, `staging`, `production`) on Android with unique applicationId suffixes and dynamic app names.
- **Infrastructure Services**:
  - `storage.ts` using `react-native-mmkv` v4 for fast token/preference storage.
  - `apiClient.ts` using `axios` with JWT injection/extraction interceptors and unified error processing.
  - `useAppStore.ts` using `zustand` to manage theme states and session data.
  - Reusable UI component systems: `Button`, `TextField`, `PasswordField`, `Card`, `LoadingView`, `EmptyState`, `ErrorView`, `Avatar`, `AppBar`, and `ConfirmationDialog`.
- **Navigation & Routing**:
  - Built `AppNavigator.tsx`, `AuthNavigator.tsx`, and `TabNavigator.tsx` to handle splash screens, sign-in redirection, and inner bottom tabs.
- **Features Implemented**:
  - **Auth**: API layers (`authApi.ts`), `useAuth` hook, validation, and screens (`SplashScreen`, `LoginScreen`, `RegisterScreen`, `ForgotPasswordScreen`).
  - **Competitions**: API layers (`competitionsApi.ts`), query hooks (`useCompetitions.ts`), and screens (`HomeScreen`, `CompetitionsListScreen`, `CompetitionDetailsScreen`, `SubmitPredictionScreen`).
  - **Leaderboard**: API layers (`leaderboardApi.ts`), hook (`useLeaderboard.ts`), and standings screen (`LeaderboardScreen`).
  - **Profile**: Screen (`ProfileScreen`) supporting preferences (theme switching) and Sign Out confirm modal triggers.

## Decisions made

- **React Native CLI**: Chosen over Expo to enable standard build flavor selection in Android Studio / Xcode.
- **TanStack Query hooks**: Chose to decouple UI components from data fetching by encapsulating all query configurations and mutations in custom hook wrappers.
- **Theme tokens**: Created a centralized custom theme stylesheet system (`theme.ts`) supporting light and dark modes natively.

## Problems solved

- **Nitro Modules Link Error**: Installed `react-native-nitro-modules` alongside `react-native-mmkv` to resolve compilation failures on Android (`Project with path ':react-native-nitro-modules' could not be found`).
- **Babel Export Namespace Error**: Downgraded pre-release `zod` v4 (which uses unsupported export namespace syntax) to stable `^3.23.8` to fix Metro bundle failures.
- **Gradle Daemon Locks**: Resolved Gradle execution history locks after memory/space crashes by calling `./gradlew --stop` and clearing `.gradle/` caches.

## Current state

- **Compilation**: The Android development build compiles cleanly (`./gradlew assembleDevelopmentDebug` succeeds).
- **Type Checking**: Static type check returns zero errors (`npx tsc --noEmit` succeeds).
- **Navigation Flow**: Conditional stack switching works based on Zustand stores and MMKV credentials.

## Next session starts with

- **Simulator Verification**: Launch the app on Android and iOS simulators to verify layouts and navigation.
- **Real-Time Integration**: Implement WebSocket listeners (using `socket.io-client`) to subscribe to the `leaderboardUpdated` gateway.

## Open questions

- **Staging/Production APIs**: Verify backend endpoints for staging/production environments to populate `.env.staging` and `.env.production`.
