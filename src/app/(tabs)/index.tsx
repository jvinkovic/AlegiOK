import { router, useIsFocused } from 'expo-router';
import { useState } from 'react';

import { BarcodeScanner } from '@/components/barcode-scanner';
import { AppText, Button, Card, Field, Row, Screen } from '@/components/ui';
import { cleanBarcode, isPlausibleBarcode } from '@/lib/barcode';
import { hasActiveAlerts } from '@/lib/check';
import { useData, useT } from '@/store/data-provider';

export default function ScanScreen() {
  const t = useT();
  const { data } = useData();
  const focused = useIsFocused();
  const [typed, setTyped] = useState('');
  const [error, setError] = useState('');

  const openReport = (barcode: string) => router.push({ pathname: '/report/[barcode]', params: { barcode } });

  const submitTyped = () => {
    const code = cleanBarcode(typed);
    if (!isPlausibleBarcode(code)) {
      setError(t('scan.invalid'));
      return;
    }
    setError('');
    openReport(code);
  };

  const nothingSelected = !hasActiveAlerts(data.settings.enabledAllergens, data.customAlerts);

  return (
    <Screen>
      <AppText variant="title">{t('scan.title')}</AppText>
      {nothingSelected ? (
        <Card>
          <AppText>{t('scan.noAlerts')}</AppText>
          <Button title={t('scan.pickAlerts')} variant="secondary" onPress={() => router.navigate('/alerts')} />
        </Card>
      ) : null}
      <AppText variant="muted">{t('scan.hint')}</AppText>
      {/* Mounting the scanner only while focused stops the camera on other tabs and re-arms it on return. */}
      {focused ? <BarcodeScanner onScanned={openReport} /> : null}
      <Field
        label={t('scan.typeLabel')}
        value={typed}
        onChangeText={setTyped}
        onSubmitEditing={submitTyped}
        keyboardType="number-pad"
        returnKeyType="search"
        placeholder="3850000000000"
        error={error}
      />
      <Row>
        <Button title={t('scan.lookup')} onPress={submitTyped} />
      </Row>
    </Screen>
  );
}
