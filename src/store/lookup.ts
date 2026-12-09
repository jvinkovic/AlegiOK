import Constants from 'expo-constants';
import { useCallback, useState } from 'react';
import { Platform } from 'react-native';

import { sameBarcode } from '@/lib/barcode';
import { checkProduct, offCheckInput } from '@/lib/check';
import { upsertProduct } from '@/lib/data';
import { fetchProduct } from '@/lib/off';
import type { OffProduct, SavedProduct } from '@/lib/types';

import { useData } from './data-provider';

// Open Food Facts asks apps to identify themselves. Browsers forbid setting this header.
const USER_AGENT =
  Platform.OS === 'web' ? undefined : `AlergiOK/${Constants.expoConfig?.version ?? '1.0.0'} (${Platform.OS})`;

export function lookupProduct(barcode: string, signal?: AbortSignal): Promise<OffProduct | null> {
  return fetchProduct(barcode, { signal, userAgent: USER_AGENT });
}

export type RecheckStatus = 'checking' | 'notFound' | 'error';

/** One-tap recheck of saved products against Open Food Facts and the current alert list. */
export function useRecheck() {
  const { update } = useData();
  const [status, setStatus] = useState<Record<string, RecheckStatus>>({});

  const setFor = useCallback((id: string, value: RecheckStatus | null) => {
    setStatus((current) => {
      const next = { ...current };
      if (value) next[id] = value;
      else delete next[id];
      return next;
    });
  }, []);

  const recheck = useCallback(
    async (product: SavedProduct) => {
      if (!product.barcode) return;
      setFor(product.id, 'checking');
      try {
        const off = await lookupProduct(product.barcode);
        if (!off) {
          setFor(product.id, 'notFound');
          return;
        }
        update((data) => {
          const saved = data.products.find((p) => p.id === product.id);
          // The barcode may have been edited while the lookup was running.
          if (!saved || !sameBarcode(saved.barcode, product.barcode)) return data;
          const lastCheck = checkProduct(offCheckInput(off), data.settings.enabledAllergens, data.customAlerts);
          return upsertProduct(data, { ...saved, lastCheck });
        });
        setFor(product.id, null);
      } catch {
        setFor(product.id, 'error');
      }
    },
    [setFor, update],
  );

  return { recheck, status };
}
