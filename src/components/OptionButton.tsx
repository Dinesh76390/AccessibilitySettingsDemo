import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import type { AppPalette } from '../theme/palette';

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
  palette: AppPalette;
  accessibilityLabel: string;
};

export function OptionButton({ label, selected, onPress, palette, accessibilityLabel }: Props) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: selected ? palette.selected : palette.surface,
          borderColor: selected ? palette.primary : palette.border,
          opacity: pressed ? 0.75 : 1,
        },
      ]}
    >
      <Text style={[styles.label, { color: palette.text, fontWeight: selected ? '700' : '500' }]}>
        {selected ? '✓  ' : ''}{label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 14,
    justifyContent: 'center',
    marginRight: 8,
    marginBottom: 8,
  },
  label: { fontSize: 15 },
});
