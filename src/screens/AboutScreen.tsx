import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { AppPalette } from '../theme/palette';

type Props = { palette: AppPalette };

export function AboutScreen({ palette }: Props) {
  const items = [
    ['Text size', 'Choose a readable font size between 12 and 32 sp.'],
    ['Contrast', 'Switch between normal and high-contrast colour themes.'],
    ['Local storage', 'Preferences are stored on this device using AsyncStorage.'],
    ['Privacy', 'This demo uses synthetic content and does not request device permissions or send data to a server.'],
  ];
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={[styles.title, { color: palette.text }]}>About this demo</Text>
      <Text style={[styles.subtitle, { color: palette.muted }]}>A standalone accessibility settings prototype built for a fictional assessment scenario.</Text>
      {items.map(([title, body]) => (
        <View key={title} style={[styles.item, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[styles.itemTitle, { color: palette.text }]}>{title}</Text>
          <Text style={[styles.body, { color: palette.muted }]}>{body}</Text>
        </View>
      ))}
      <Text style={[styles.note, { color: palette.muted }]}>Assessment scope: persist text-size and contrast preferences, provide simple navigation and clear feedback, handle invalid input and cancellation, and keep permissions minimal.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 25, fontWeight: '800' },
  subtitle: { fontSize: 14, lineHeight: 22, marginTop: 8, marginBottom: 16 },
  item: { borderWidth: 1, borderRadius: 15, padding: 16, marginTop: 10 },
  itemTitle: { fontSize: 16, fontWeight: '800' },
  body: { fontSize: 14, lineHeight: 21, marginTop: 6 },
  note: { fontSize: 12, lineHeight: 19, marginTop: 18 },
});
