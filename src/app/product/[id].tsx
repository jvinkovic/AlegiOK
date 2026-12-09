import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { BarcodeScanner } from '@/components/barcode-scanner';
import { confirm } from '@/components/confirm';
import { RecheckRow } from '@/components/recheck-status';
import { AppText, Button, Card, Field, Row, Screen } from '@/components/ui';
import { VerdictSummary } from '@/components/verdict';
import { cleanBarcode, isPlausibleBarcode, sameBarcode } from '@/lib/barcode';
import { DEFAULT_CURRENCY, formatPriceInput, newProduct, parsePrice, removeProduct, upsertProduct } from '@/lib/data';
import type { SavedProduct } from '@/lib/types';
import { useData, useT } from '@/store/data-provider';
import { useRecheck } from '@/store/lookup';

function leave() {
  if (router.canGoBack()) router.back();
  else router.replace('/products');
}

export default function ProductScreen() {
  const params = useLocalSearchParams<{ id: string; barcode?: string }>();
  const t = useT();
  const { data } = useData();
  const isNew = params.id === 'new';
  const existing = data.products.find((p) => p.id === params.id);

  if (!isNew && !existing) {
    return (
      <Screen>
        <AppText>{t('form.missing')}</AppText>
        <Row>
          <Button title={t('tab.products')} variant="secondary" onPress={() => router.replace('/products')} />
        </Row>
      </Screen>
    );
  }
  return <ProductForm existing={existing} initialBarcode={params.barcode ?? ''} />;
}

function ProductForm({ existing, initialBarcode }: { existing?: SavedProduct; initialBarcode: string }) {
  const t = useT();
  const { data, update } = useData();
  const { recheck, status } = useRecheck();
  const [name, setName] = useState(existing?.name ?? '');
  const [barcode, setBarcode] = useState(existing?.barcode ?? initialBarcode);
  const [note, setNote] = useState(existing?.note ?? '');
  const [whereToBuy, setWhereToBuy] = useState(existing?.whereToBuy ?? '');
  const [price, setPrice] = useState(formatPriceInput(existing?.price ?? null, data.settings.language));
  const [currency, setCurrency] = useState(existing?.currency ?? DEFAULT_CURRENCY);
  const [scanning, setScanning] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; barcode?: string; price?: string }>({});

  const save = () => {
    const code = cleanBarcode(barcode);
    const parsedPrice = parsePrice(price);
    const nextErrors = {
      name: name.trim() ? undefined : t('form.nameRequired'),
      barcode: !code || isPlausibleBarcode(code) ? undefined : t('form.barcodeInvalid'),
      price: Number.isNaN(parsedPrice) ? t('form.priceInvalid') : undefined,
    };
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.barcode || nextErrors.price) return;

    const fields = {
      name: name.trim(),
      barcode: code,
      note: note.trim(),
      whereToBuy: whereToBuy.trim(),
      price: parsedPrice,
      currency: currency.trim(),
    };
    const product: SavedProduct = existing
      ? {
          ...existing,
          ...fields,
          // A different barcode means a different product, so the old result no longer applies.
          lastCheck: sameBarcode(existing.barcode, code) ? existing.lastCheck : null,
          updatedAt: new Date().toISOString(),
        }
      : newProduct(fields);
    update((current) => upsertProduct(current, product));
    leave();
  };

  const remove = async () => {
    if (!existing) return;
    if (!(await confirm(t('form.deleteConfirm'), t('common.delete'), t('common.cancel')))) return;
    update((current) => removeProduct(current, existing.id));
    leave();
  };

  return (
    <Screen>
      <Stack.Screen options={{ title: existing ? t('form.editTitle') : t('form.newTitle') }} />

      {existing?.lastCheck ? (
        <Card>
          <VerdictSummary result={existing.lastCheck} />
        </Card>
      ) : null}
      {existing?.barcode ? (
        <Card>
          <RecheckRow product={existing} status={status[existing.id]} onRecheck={() => recheck(existing)} />
          <Row>
            <Button
              small
              variant="secondary"
              title={t('form.openReport')}
              onPress={() => router.push({ pathname: '/report/[barcode]', params: { barcode: existing.barcode } })}
            />
          </Row>
        </Card>
      ) : null}

      <Field label={t('form.name')} value={name} onChangeText={setName} error={errors.name} />
      <Field
        label={t('form.barcode')}
        value={barcode}
        onChangeText={setBarcode}
        keyboardType="number-pad"
        error={errors.barcode}
      />
      <Row>
        <Button
          small
          variant="secondary"
          title={scanning ? t('camera.close') : t('form.scan')}
          onPress={() => setScanning((s) => !s)}
        />
      </Row>
      {scanning ? (
        <BarcodeScanner
          onScanned={(code) => {
            setBarcode(code);
            setScanning(false);
          }}
        />
      ) : null}
      <Field
        label={t('form.note')}
        value={note}
        onChangeText={setNote}
        placeholder={t('form.notePlaceholder')}
        multiline
      />
      <Field
        label={t('form.whereToBuy')}
        value={whereToBuy}
        onChangeText={setWhereToBuy}
        placeholder={t('form.wherePlaceholder')}
      />
      <Field
        label={t('form.price')}
        value={price}
        onChangeText={setPrice}
        keyboardType="decimal-pad"
        placeholder="2,49"
        error={errors.price}
      />
      <Field
        label={t('form.currency')}
        value={currency}
        onChangeText={setCurrency}
        placeholder={DEFAULT_CURRENCY}
        autoCapitalize="characters"
        autoCorrect={false}
      />

      <Row>
        <Button title={t('form.save')} onPress={save} />
        {existing ? <Button title={t('form.delete')} variant="danger" onPress={remove} /> : null}
      </Row>
    </Screen>
  );
}
