import { Tabs } from 'expo-router/js-tabs';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import type { ColorValue } from 'react-native';

import { useTheme } from '@/hooks/use-theme';
import { useT } from '@/store/data-provider';

function tabIcon(name: SymbolViewProps['name']) {
  return function TabIcon({ color }: { color: ColorValue }) {
    return <SymbolView name={name} tintColor={color} size={24} />;
  };
}

const SCAN_ICON = tabIcon({ ios: 'barcode.viewfinder', android: 'barcode_scanner', web: 'barcode_scanner' });
const PRODUCTS_ICON = tabIcon({ ios: 'list.bullet', android: 'list', web: 'list' });
const ALERTS_ICON = tabIcon({ ios: 'exclamationmark.triangle', android: 'warning', web: 'warning' });

export default function TabLayout() {
  const t = useT();
  const theme = useTheme();
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: theme.primary }}>
      <Tabs.Screen name="index" options={{ title: t('tab.scan'), tabBarIcon: SCAN_ICON }} />
      <Tabs.Screen name="products" options={{ title: t('tab.products'), tabBarIcon: PRODUCTS_ICON }} />
      <Tabs.Screen name="alerts" options={{ title: t('tab.alerts'), tabBarIcon: ALERTS_ICON }} />
    </Tabs>
  );
}
