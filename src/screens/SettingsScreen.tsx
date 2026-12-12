import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { OptionButton } from '../components/OptionButton';
import { PreviewCard } from '../components/PreviewCard';
import type { AccessibilitySettings, ContrastMode } from '../types/settings';
import { MAX_FONT_SIZE, MIN_FONT_SIZE } from '../types/settings';
import { getPalette, type AppPalette } from '../theme/palette';

type Props = {
  savedSettings: AccessibilitySettings;
  palette: AppPalette;
  onSave: (settings: AccessibilitySettings) => Promise<void>;
  onCancel: () => void;
};

export function SettingsScreen({ savedSettings, palette, onSave, onCancel }: Props) {
  const [fontInput, setFontInput] = useState(String(savedSettings.fontSize));
  const [contrast, setContrast] = useState<ContrastMode>(savedSettings.contrast);
  const [saving, setSaving] = useState(false);
  const parsedFontSize = Number(fontInput);
  const isValid = /^\d+$/.test(fontInput.trim()) && Number.isInteger(parsedFontSize) && parsedFontSize >= MIN_FONT_SIZE && parsedFontSize <= MAX_FONT_SIZE;
  const draft: AccessibilitySettings = useMemo(() => ({ fontSize: isValid ? parsedFontSize : savedSettings.fontSize, contrast }), [isValid, parsedFontSize, contrast, savedSettings.fontSize]);
  const previewPalette = useMemo(() => getPalette(contrast), [contrast]);

  const choosePreset = (value: number) => setFontInput(String(value));
  const handleCancel = () => {
    Alert.alert('Discard changes?', 'Your unsaved changes will be discarded.', [
      { text: 'Keep editing', style: 'cancel' },
      { text: 'Discard', style: 'destructive', onPress: onCancel },
    ]);
  };
  const handleSave = async () => {
    if (!isValid) return;
    setSaving(true);
    try {
      await onSave({ fontSize: parsedFontSize, contrast });
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
      <Text style={[styles.title, { color: palette.text }]}>Accessibility settings</Text>
      <Text style={[styles.subtitle, { color: palette.muted }]}>Choose how text and colours appear in this demo.</Text>

      <View style={[styles.section, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <Text style={[styles.sectionTitle, { color: palette.text }]}>1. Text size</Text>
        <Text style={[styles.help, { color: palette.muted }]}>Select a preset or enter a custom size from {MIN_FONT_SIZE} to {MAX_FONT_SIZE}.</Text>
        <View style={styles.options}>
          {[14, 18, 22, 28].map((size) => (
            <OptionButton key={size} label={size === 14 ? 'Small' : size === 18 ? 'Medium' : size === 22 ? 'Large' : 'Extra large'} selected={fontInput === String(size)} onPress={() => choosePreset(size)} palette={palette} accessibilityLabel={`Set text size to ${size}`} />
          ))}
        </View>
        <Text style={[styles.fieldLabel, { color: palette.text }]}>Custom font size (sp)</Text>
        <TextInput
          accessibilityLabel="Custom font size, between 12 and 32"
          keyboardType="number-pad"
          value={fontInput}
          onChangeText={setFontInput}
          maxLength={3}
          placeholder="12–32"
          placeholderTextColor={palette.muted}
          style={[styles.input, { color: palette.text, borderColor: isValid ? palette.border : palette.danger, backgroundColor: palette.background }]}
        />
        {!isValid && <Text accessibilityRole="alert" style={{ color: palette.danger, marginTop: 7, fontSize: 13 }}>Enter a whole number between {MIN_FONT_SIZE} and {MAX_FONT_SIZE}.</Text>}
      </View>

      <View style={[styles.section, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <Text style={[styles.sectionTitle, { color: palette.text }]}>2. Contrast</Text>
        <Text style={[styles.help, { color: palette.muted }]}>High contrast uses stronger colours for improved readability.</Text>
        <View style={styles.options}>
          <OptionButton label="Normal" selected={contrast === 'normal'} onPress={() => setContrast('normal')} palette={palette} accessibilityLabel="Normal contrast" />
          <OptionButton label="High contrast" selected={contrast === 'high'} onPress={() => setContrast('high')} palette={palette} accessibilityLabel="High contrast" />
        </View>
      </View>

      <Text style={[styles.sectionTitle, { color: palette.text, marginTop: 20 }]}>3. Preview your changes</Text>
      <PreviewCard settings={draft} palette={previewPalette} />
      <View style={styles.actions}>
        <Text onPress={handleCancel} accessibilityRole="button" style={[styles.cancel, { color: palette.text, borderColor: palette.border }]}>Cancel</Text>
        <Text onPress={handleSave} accessibilityRole="button" accessibilityState={{ disabled: !isValid || saving }} style={[styles.save, { backgroundColor: !isValid || saving ? palette.muted : palette.primary, opacity: !isValid || saving ? 0.55 : 1 }]}>{saving ? 'Saving…' : 'Save preferences'}</Text>
      </View>
      <Text style={[styles.footer, { color: palette.muted }]}>Changes are saved only when you select Save preferences. Cancel keeps your previous saved settings.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 25, fontWeight: '800' },
  subtitle: { fontSize: 14, lineHeight: 21, marginTop: 7, marginBottom: 18 },
  section: { borderWidth: 1, borderRadius: 17, padding: 16, marginTop: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '800' },
  help: { fontSize: 13, lineHeight: 20, marginTop: 7, marginBottom: 13 },
  options: { flexDirection: 'row', flexWrap: 'wrap' },
  fieldLabel: { fontSize: 13, fontWeight: '700', marginTop: 8, marginBottom: 7 },
  input: { borderWidth: 1.5, borderRadius: 11, minHeight: 48, paddingHorizontal: 13, fontSize: 16 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 22 },
  cancel: { flex: 1, textAlign: 'center', overflow: 'hidden', borderWidth: 1, borderRadius: 12, paddingVertical: 15, fontWeight: '700' },
  save: { flex: 1.5, color: '#FFFFFF', textAlign: 'center', overflow: 'hidden', borderRadius: 12, paddingVertical: 15, fontWeight: '800' },
  footer: { fontSize: 12, lineHeight: 18, marginTop: 13 },
});
