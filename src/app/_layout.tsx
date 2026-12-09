import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';

import { DataProvider, useT } from '@/store/data-provider';

function RootStack() {
  const t = useT();
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'AlergiOK' }} />
      <Stack.Screen name="report/[barcode]" options={{ title: t('report.title') }} />
      <Stack.Screen name="product/[id]" options={{ title: t('form.editTitle') }} />
      <Stack.Screen name="privacy" options={{ title: t('privacy.title') }} />
    </Stack>
  );
}

export default function RootLayout() {
  const scheme = useColorScheme();
  return (
    <ThemeProvider value={scheme === 'dark' ? DarkTheme : DefaultTheme}>
      <DataProvider>
        <RootStack />
      </DataProvider>
    </ThemeProvider>
  );
}
