# Implementation Notes

## 1. Objective

Build a standalone mobile accessibility settings demo for a fictional client. The app demonstrates persistence of text-size and contrast preferences, simple navigation, clear input feedback, validation, cancellation handling, and minimal permissions.

## 2. Approach

The application is built with React Native, Expo and TypeScript. The app has three lightweight views: Home, Settings and About. A small tab bar switches between them without requiring a backend or account integration.

## 3. Data model

`AccessibilitySettings` contains:

- `fontSize`: integer from 12 to 32, measured in React Native scale-independent points (sp).
- `contrast`: either `normal` or `high`.

Default values are 18 sp and normal contrast.

## 4. Persistence

`src/storage/settingsStorage.ts` uses AsyncStorage with the key `@accessibility-settings-demo/preferences-v1`. On startup, the app reads and validates the stored JSON. Missing, malformed or out-of-range data falls back to safe defaults. Saving validates the values before writing them.

## 5. User interaction

- The Settings view offers four named presets and a custom integer font-size field.
- Custom values outside 12–32, decimal values, blank values and non-numeric values are rejected with visible feedback; Save is disabled while invalid.
- The preview updates as the user changes the draft.
- Save persists the draft and returns to Home.
- Cancel asks for confirmation before discarding unsaved changes.
- The Home view shows the currently saved settings.

## 6. Contrast behavior

Normal and high contrast use separate colour palettes. High contrast uses a black background, near-black surfaces, white text and a bright yellow accent/border to make controls easier to distinguish.

## 7. Permissions and data

The prototype does not request camera, contacts, location, microphone, notification or other device permissions. It uses fictional sample text and stores preferences locally. There is no company integration, server, analytics or personal data collection.

## 8. Quality checks

Run `npm run typecheck` and complete every item in `TEST_PLAN.md` on a device or emulator. Record actual results and fix any issues before submission. The source package is a starter implementation; runtime compatibility must be confirmed in the target local Expo environment.
