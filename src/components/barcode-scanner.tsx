import { CameraView, useCameraPermissions, type BarcodeScanningResult, type BarcodeSettings } from 'expo-camera';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { cleanBarcode, isPlausibleBarcode } from '@/lib/barcode';
import { barcodeDetectorReady, prepareBarcodeDetector } from '@/lib/zxing-setup';
import { useT } from '@/store/data-provider';

import { AppText, Button } from './ui';

const SCANNER_SETTINGS: BarcodeSettings = { barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e'] };

/**
 * Camera preview that reports the first valid product barcode it sees.
 * It reports once per mount: unmount it (for example when the screen loses focus) to scan again.
 */
export function BarcodeScanner({ onScanned }: { onScanned: (barcode: string) => void }) {
  const t = useT();
  const theme = useTheme();
  const [permission, requestPermission] = useCameraPermissions();
  const [failed, setFailed] = useState(false);
  const [detectorReady, setDetectorReady] = useState(barcodeDetectorReady);
  const reported = useRef(false);

  useEffect(() => {
    if (!detectorReady) prepareBarcodeDetector().then(() => setDetectorReady(true), () => setFailed(true));
  }, [detectorReady]);

  // The camera calls this for every frame with a barcode in view, so the cheap check goes first.
  const handleScan = ({ data }: BarcodeScanningResult) => {
    if (reported.current) return;
    const code = cleanBarcode(data);
    if (!isPlausibleBarcode(code)) return;
    reported.current = true;
    onScanned(code);
  };

  let message: string | null = null;
  if (failed) message = t('camera.unavailable');
  else if (permission && !permission.granted && !permission.canAskAgain) message = t('camera.denied');

  return (
    <View style={[styles.frame, { backgroundColor: theme.card, borderColor: theme.border }]}>
      {message ? (
        <AppText variant="muted" style={styles.center}>
          {message}
        </AppText>
      ) : !permission || !detectorReady ? null : !permission.granted ? (
        <View style={styles.permission}>
          <AppText variant="muted" style={styles.center}>
            {t('camera.permission')}
          </AppText>
          <Button title={t('camera.allow')} onPress={requestPermission} />
        </View>
      ) : (
        <CameraView
          style={StyleSheet.absoluteFill}
          facing="back"
          barcodeScannerSettings={SCANNER_SETTINGS}
          onBarcodeScanned={handleScan}
          onMountError={() => setFailed(true)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    height: 260,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  permission: { gap: Spacing.md, alignItems: 'center' },
  center: { textAlign: 'center' },
});
