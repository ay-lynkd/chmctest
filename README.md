# CHMCTest

React Native mobile app boilerplate with **TypeScript** and **Expo**.

## Stack

- [Expo](https://expo.dev/) (SDK 55)
- [React Native](https://reactnative.dev/)
- [TypeScript](https://www.typescriptlang.org/)

## Project structure

```
├── App.tsx                 # App entry component
├── src/
│   ├── components/         # Reusable UI components
│   ├── screens/            # Screen components
│   ├── theme/              # Colors, spacing, etc.
│   └── types/              # Shared TypeScript types
├── assets/                 # Images, fonts, etc.
└── app.json                # Expo config
```

## Setup

```bash
npm install
```

## Run

- **Development server:** `npm start`
- **iOS simulator:** `npm run ios`
- **Android emulator:** `npm run android`
- **Web:** `npm run web`

Use the Expo Go app on your device and scan the QR code for a quick test.

### App not loading on your phone?

1. **Use tunnel mode** (phone and computer on different networks or connection fails):
   ```bash
   npm run tunnel
   ```
   Then scan the new QR code with Expo Go. The first time may take a minute.

2. **Same Wi‑Fi:** If using LAN, ensure your phone and computer are on the same Wi‑Fi and that your network allows device-to-device access.

3. **Expo Go version:** Install the latest [Expo Go](https://expo.dev/go) from the App Store / Play Store so it matches Expo SDK 55.

4. **Red screen / “Something went wrong”:** The app now shows errors on the device. Check the message and the terminal where `expo start` is running for the stack trace.

## Next steps

- Add navigation (e.g. `@react-navigation/native` + `expo-router` or stack navigator).
- Add more screens under `src/screens/` and components under `src/components/`.
- Extend `src/theme/constants.ts` with typography and other design tokens.
