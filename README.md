# HouseOfEdTech — Expo demo

Dark-themed Expo React Native app featuring an optimized web view, delayed local notifications, and an HLS video player with navigation between both experiences.

## Features

- WebView embeds https://houseofedtech.in/ with loading indicator and cached loading tweaks.
- Two native notification triggers (2s and 4s delays); one deep-links to the Video screen on tap.
- Bonus: notification sent after the first successful WebView load.
- Video page uses Expo AV for HLS playback with play/pause, mute, skip controls, fullscreen, and stream switching (Mux + Shaka demo sources).
- Native stack navigation with shared dark theme using React Native Paper.

## Getting started

> **Important**: This app requires a **development build** because Expo removed local notification support from Expo Go starting with SDK 53. You cannot test notifications in Expo Go.

1. Install dependencies:
   ```sh
   npm install
   ```
2. Build and install the development build:
   ```sh
   # For Android
   eas build --profile development --platform android
   # For iOS
   eas build --profile development --platform ios
   ```
3. Run with development client:
   ```sh
   npm run start -- --dev-client
   ```
   Scan the QR code or connect directly to your device.

## App structure

- `App.tsx`: sets up navigation, theming, status bar, and notification bootstrap.
- `src/screens/WebViewScreen.tsx`: embeds the site plus notification buttons and navigation CTA.
- `src/screens/VideoScreen.tsx`: HLS video player with custom controls and source switching.
- `src/services/notifications.ts`: permission setup, Android channel, scheduling helpers, and deep-link handling.
- `src/theme.ts`: shared dark palette for Paper and React Navigation.

## Notes

- **Dev build required**: Local notifications only work in development/production builds, not in Expo Go (SDK 53+).
- Notifications use `expo-notifications` with a default channel on Android and deep-link into the Video screen when the CTA notification is tapped.
- Video playback uses `expo-av` (note: `expo-av` is deprecated in favor of `expo-video` for new projects, but remains functional for SDK 54. We continue using it here because `expo-video` doesn't yet support all legacy AV features like comprehensive audio handling and is still stabilizing its API surface).
- Fullscreen playback relies on the native player; custom controls work alongside native controls for quick skips/mutes.
- Tested against Expo SDK 54; assets reference the existing template icons.
