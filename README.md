# Accessibility Settings Demo

A standalone React Native + Expo prototype for the fictional Create Mind Mobile App Development assessment.

## Features

- Text size presets (Small, Medium, Large, Extra large) and custom size input (12–32 sp).
- Normal and high-contrast themes.
- Live preview of the selected draft settings.
- Save preferences to device-local storage with AsyncStorage.
- Restore saved preferences when the app is restarted.
- Cancel/discard unsaved changes with confirmation.
- Input validation and clear error feedback.
- Simple Home, Settings and About navigation.
- No account, backend, real company integration, or unnecessary device permissions.

## Tech stack

- React Native
- Expo SDK 58
- TypeScript
- AsyncStorage

## Requirements

- Node.js 22.13 or newer (recommended for Expo SDK 58)
- npm
- VS Code
- Expo Go compatible with the selected SDK, or an Android development build/emulator

## Run locally

```bash
npm install
npx expo install --fix
npx expo start
```

Scan the QR code using a compatible Expo Go app, or press `a` to open an Android emulator.

If the phone and computer cannot connect over the local network:

```bash
npx expo start --tunnel
```

## Type check

```bash
npm run typecheck
```

## Project structure

```text
AccessibilitySettingsDemo/
├── App.tsx
├── app.json
├── package.json
├── src/
│   ├── components/
│   │   ├── OptionButton.tsx
│   │   └── PreviewCard.tsx
│   ├── screens/
│   │   ├── AboutScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── storage/
│   │   └── settingsStorage.ts
│   ├── theme/
│   │   └── palette.ts
│   └── types/
│       └── settings.ts
├── IMPLEMENTATION_NOTES.md
└── TEST_PLAN.md
```

## Data and privacy

The app stores only the selected font size and contrast mode in AsyncStorage on the device. The sample text is fictional. No network request or device permission is required.

## Assessment note

Run the test plan on a real device or emulator before submitting. Do not claim a test passed until you have personally executed it and recorded the result.
