import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { PreviewCard } from '../components/PreviewCard';
import type { AccessibilitySettings } from '../types/settings';
import type { AppPalette } from '../theme/palette';

type Props = { settings: AccessibilitySettings; palette: AppPalette; onOpenSettings: () => void };

export function HomeScreen({ settings, palette, onOpenSettings }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.headingRow}>
        <View style={[styles.iconCircle, { backgroundColor: palette.selected }]}>
          <Text style={{ fontSize: 25 }}>◉</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.kicker, { color: palette.muted }]}>ACCESSIBILITY DEMO</Text>
          <Text style={[styles.title, { color: palette.text }]}>Make it easier to read.</Text>
        </View>
      </View>
      <Text style={[styles.description, { color: palette.muted }]}>Adjust the appearance of this sample app to match your reading preference.</Text>
      <PreviewCard settings={settings} palette={palette} />
      <View style={[styles.summary, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <Text style={[styles.sectionTitle, { color: palette.text }]}>Your saved preferences</Text>
        <View style={styles.summaryLine}>
          <Text style={{ color: palette.muted }}>Text size</Text>
          <Text style={{ color: palette.text, fontWeight: '700' }}>{settings.fontSize} sp</Text>
        </View>
        <View style={styles.summaryLine}>
          <Text style={{ color: palette.muted }}>Contrast</Text>
          <Text style={{ color: palette.text, fontWeight: '700' }}>{settings.contrast === 'high' ? 'High contrast' : 'Normal contrast'}</Text>
        </View>
      </View>
      <Text style={[styles.hint, { color: palette.muted }]}>Your choices are stored on this device and restored when you reopen the app.</Text>
      <Text onPress={onOpenSettings} accessibilityRole="button" style={[styles.link, { color: palette.primary }]}>Open accessibility settings  →</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 36 },
  headingRow: { flexDirection: 'row', alignItems: 'center', gap: 13, marginTop: 8 },
  iconCircle: { width: 54, height: 54, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  kicker: { fontSize: 10, fontWeight: '800', letterSpacing: 1.4 },
  title: { fontSize: 24, fontWeight: '800', marginTop: 4 },
  description: { fontSize: 15, lineHeight: 23, marginTop: 18 },
  summary: { borderWidth: 1, borderRadius: 18, padding: 17, marginTop: 18 },
  sectionTitle: { fontSize: 16, fontWeight: '800', marginBottom: 14 },
  summaryLine: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  hint: { fontSize: 13, lineHeight: 20, marginTop: 16 },
  link: { fontSize: 15, fontWeight: '800', marginTop: 20, paddingVertical: 10 },
});
