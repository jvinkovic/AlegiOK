import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';

import { emptyData, parseData, STORAGE_KEY } from '@/lib/data';
import { languageFromLocale, translate, type StringKey } from '@/lib/i18n';
import type { AppData, Lang } from '@/lib/types';

interface DataContextValue {
  data: AppData;
  update: (change: (data: AppData) => AppData) => void;
  clear: () => Promise<void>;
}

const DataContext = createContext<DataContextValue | null>(null);

const deviceLanguage = (): Lang => languageFromLocale(getLocales()[0]?.languageCode);

/** Holds all user data in memory and mirrors it to on-device storage (localStorage on the web). */
export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData | null>(null);
  // Stays false when reading failed, so empty fallback data never overwrites what is stored.
  const [canSave, setCanSave] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        setData(parseData(raw, deviceLanguage()));
        setCanSave(true);
      })
      .catch(() => setData(emptyData(deviceLanguage())));
  }, []);

  useEffect(() => {
    if (data && canSave) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)).catch(() => {});
  }, [data, canSave]);

  const update = useCallback((change: (data: AppData) => AppData) => {
    setData((current) => (current ? change(current) : current));
  }, []);

  // What remains stored afterwards is the empty default, which holds no personal data.
  const clear = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
    setData(emptyData(deviceLanguage()));
    setCanSave(true);
  }, []);

  const value = useMemo(() => (data ? { data, update, clear } : null), [data, update, clear]);

  if (!value) return null;
  return <DataContext value={value}>{children}</DataContext>;
}

export function useData(): DataContextValue {
  const value = use(DataContext);
  if (!value) throw new Error('useData must be used inside DataProvider');
  return value;
}

export function useLang(): Lang {
  return useData().data.settings.language;
}

export function useT() {
  const lang = useLang();
  return useCallback((key: StringKey, vars?: Record<string, string>) => translate(lang, key, vars), [lang]);
}
