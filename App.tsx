import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { HomeScreen } from './src/screens/HomeScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { AboutScreen } from './src/screens/AboutScreen';
import { loadSettings, saveSettings } from './src/storage/settingsStorage';
import { DEFAULT_SETTINGS, type AccessibilitySettings } from './src/types/settings';
import { getPalette } from './src/theme/palette';

type Tab = 'home' | 'settings' | 'about';

export default function App() {
  const [settings, setSettings] = useState<AccessibilitySettings>(DEFAULT_SETTINGS);
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [loading, setLoading] = useState(true);
  const palette = getPalette(settings.contrast);

  useEffect(() => {
    let mounted = true;
    loadSettings().then((stored) => {
      if (mounted) setSettings(stored);
    }).finally(() => {
      if (mounted) setLoading(false);
    });
    return () => { mounted = false; };
  }, []);

  const handleSave = async (next: AccessibilitySettings) => {
    try {
      await saveSettings(next);
      setSettings(next);
      setActiveTab('home');
    } catch {
      Alert.alert('Could not save', 'Your preferences could not be saved. Please try again.');
    }
  };

  const renderScreen = () => {
    if (activeTab === 'settings') {
      return <SettingsScreen key={`${settings.fontSize}-${settings.contrast}`} savedSettings={settings} palette={palette} onSave={handleSave} onCancel={() => setActiveTab('home')} />;
    }
    if (activeTab === 'about') return <AboutScreen palette={palette} />;
    return <HomeScreen settings={settings} palette={palette} onOpenSettings={() => setActiveTab('settings')} />;
  };

  if (loading) {
    return (
      <SafeAreaView style={[styles.loading, { backgroundColor: palette.background }]}>
       <StatusBar barStyle={settings.contrast === 'high' ? 'light-content' : 'dark-content'} />
        <ActivityIndicator size="large" color={palette.primary} />
        <Text style={{ color: palette.text, marginTop: 12 }}>Loading your preferences…</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: palette.background }]}>
      <StatusBar barStyle={settings.contrast === 'high' ? 'light-content' : 'dark-content'} />
      <View style={[styles.header, { borderBottomColor: palette.border }]}>
        <View>
          <Text style={[styles.brand, { color: palette.text }]}>ACCESSIBILITY</Text>
          <Text style={[styles.headerSub, { color: palette.muted }]}>Settings demo</Text>
        </View>
        <View style={[styles.statusDot, { backgroundColor: palette.success }]} />
      </View>
      <View style={styles.screen}>{renderScreen()}</View>
      <View style={[styles.tabBar, { backgroundColor: palette.surface, borderTopColor: palette.border }]}>
        {([
          ['home', '⌂', 'Home'],
          ['settings', '⚙', 'Settings'],
          ['about', 'ⓘ', 'About'],
        ] as const).map(([tab, icon, label]) => {
          const selected = activeTab === tab;
          return (
            <Text
              key={tab}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => setActiveTab(tab)}
              style={[styles.tab, { color: selected ? palette.primary : palette.muted, backgroundColor: selected ? palette.selected : 'transparent' }]}
            >
              <Text style={styles.tabIcon}>{icon}</Text>{'\n'}{label}
            </Text>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: { minHeight: 64, paddingHorizontal: 20, paddingVertical: 10, borderBottomWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { fontSize: 12, fontWeight: '900', letterSpacing: 1.6 },
  headerSub: { fontSize: 12, marginTop: 3 },
  statusDot: { width: 9, height: 9, borderRadius: 5 },
  screen: { flex: 1 },
  tabBar: { flexDirection: 'row', justifyContent: 'space-around', borderTopWidth: 1, paddingTop: 8, paddingBottom: 8 },
  tab: { minWidth: 84, textAlign: 'center', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 7, fontSize: 11, fontWeight: '700', overflow: 'hidden' },
  tabIcon: { fontSize: 19, lineHeight: 24 },
});
