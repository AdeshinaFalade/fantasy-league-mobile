# Memory — React Native Mobile Client Implementation & Sockets

Last updated: 2026-07-11T14:57:00+01:00

## What was built

- **Project Init & Configuration**: Initialized React Native TypeScript CLI project, configured Android flavors and iOS environments.
- **Dependency Resolution**: Fixed missing `RNGestureHandlerModule` crash by running `pod install` in the `ios/` folder.
- **Vector Icons Link**: Configured `Info.plist`'s `UIAppFonts` to link Ionicons and other vector fonts. Restored `project.pbxproj` to avoid compilation resource clashing (multiple commands produce `.ttf` files).
- **Core Infrastructure Services**: Fast storage with MMKV, centralized Zustand store (`useAppStore`), and Axios client (`apiClient`).
- **Endpoint Suffix Fix**: Corrected API URLs by stripping the `/api` prefix and converting `localhost` to `127.0.0.1` to prevent connection failures in the iOS simulator.
- **WebSocket Integration**:
  - Installed `socket.io-client`.
  - Implemented `SocketProvider` (`socketContext.tsx`) for managing authenticated real-time WebSocket client connections using JWT tokens.
  - Implemented `useLeaderboardSocket` hook to subscribe to group updates and invalidate TanStack Query cache on receiving `leaderboardUpdated` events.
  - Wired real-time updates to the `LeaderboardScreen`.
- **E2E Verification**:
  - Registered and logged in successfully.
  - Validated navigation transitions from Splash/Auth to the inner TabNavigator.
  - Verified league dashboard retrieval and standings room connections.
- **Query Cache Cleaning**: Cleared the React Query client cache (`queryClient.clear()`) on user logout to prevent displaying the previous user's cached data when switching accounts.
- **Admin Event Creation**: Added `create` mutation to `useGroupDetails` and built a clean `CreateEventScreen` with name/description validation. Group admins can now trigger event creation directly from the league details page.
- **3-Way Predictions (YES / NO / NO VOTE)**: Replaced the toggle switch inside `SubmitPredictionScreen` with a 3-button segmented choice bar. Omitted `NO VOTE` selections are correctly filtered from backend database payloads.
- **Completed Event Results View**: Allowed navigation to completed events from the league details view. Renders the event stats read-only and displays color-coded correction badges (Correct, Incorrect, Passed) showing user scores.
- **Back Navigation Safeguard**: Added `navigation.canGoBack()` checks across all secondary stack screens, falling back to replace navigation with `'Main'` if the stack history is empty.
- **User-Friendly Date & Time Picker**: Created a custom, high-fidelity `DateTimeSelector` component inside `CreateEventScreen.tsx` featuring a horizontal slider of dates (for the next 14 days) and wheel selection for hours, minutes (5-minute increments), and AM/PM. Avoids native picker dependency issues.

## Decisions made

- **React Native CLI**: Chosen over Expo to enable standard build flavor selection in Android Studio / Xcode.
- **Zustand + MMKV**: Fast storage for preferences and tokens.
- **Socket.io connection management**: Utilized a central `SocketProvider` context to avoid opening duplicate socket instances.
- **Standings update via cache invalidation**: Automatically refetches rankings from the backend on socket event, ensuring strict data synchronization.
- **No Vote payload omission**: Abstain selections are omitted from the array to maintain schema validation.

## Problems solved

- **RNGestureHandler crash**: Resolved via `pod install` on iOS.
- **Multiple commands produce .ttf error**: Restored `.pbxproj` manual linking and kept `UIAppFonts` in `Info.plist` so CocoaPods copies the fonts without duplicate targets.
- **API URL Connection issues**: Corrected base URL suffix and switched to `127.0.0.1` to bypass IPv6 loopback lookup failures in Simulator.
- **Cached data persistence on logout/login**: Fixed by explicitly clearing the React Query client cache when the user logs out.
- **Role detection discrepancy in single group query**: Resolved by cross-checking local `useGroups` cache to determine user's membership role (`ADMIN` or `MEMBER`) correctly.
- **GO_BACK warning when navigator stack is empty**: Fixed by wrapping back actions in `navigation.canGoBack()` checks, ensuring direct URL/deeplink/isolated testing routes navigate to Main instead of failing.

## Current state

- **Compilation**: Clean Android (`./gradlew assembleDevelopmentDebug`) and iOS builds.
- **Type Checking**: Clean static validation (`npx tsc --noEmit`).
- **Real-Time Standings**: WebSocket connection succeeds and auto-reloading functions properly.

## Next session starts with

- **Real-Time Integration Testing**: Expand socket events for real-time notifications or scoring alerts in the UI.
- **Competitions Flow Detail**: Complete event list styling, prediction submissions, and custom scoring rule overrides.

## Open questions

- **Staging/Production APIs**: Populate `.env.staging` and `.env.production` URLs when staging endpoints are verified.
