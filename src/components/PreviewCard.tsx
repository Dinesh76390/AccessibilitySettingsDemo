import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { AccessibilitySettings } from '../types/settings';
import type { AppPalette } from '../theme/palette';

type Props = { settings: AccessibilitySettings; palette: AppPalette };

export function PreviewCard({ settings, palette }: Props) {
  return (
    <View
      accessible
      accessibilityLabel={`Sample preview. Font size ${settings.fontSize}. ${settings.contrast} contrast.`}
      style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}
    >
      <Text style={[styles.eyebrow, { color: palette.muted }]}>LIVE PREVIEW</Text>
      <Text style={{ color: palette.text, fontSize: settings.fontSize, fontWeight: '700', marginTop: 10 }}>
        Welcome!
      </Text>
      <Text style={{ color: palette.text, fontSize: settings.fontSize, lineHeight: settings.fontSize * 1.55, marginTop: 6 }}>
        This sample text shows how your selected accessibility preferences will look in the app.
      </Text>
      <View style={[styles.previewPill, { backgroundColor: palette.selected, borderColor: palette.primary }]}>
        <Text style={{ color: palette.text, fontSize: Math.max(12, settings.fontSize - 3), fontWeight: '600' }}>
          Your settings preview
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: 18, padding: 18, marginTop: 12 },
  eyebrow: { fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  previewPill: { alignSelf: 'flex-start', borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, marginTop: 16 },
});
