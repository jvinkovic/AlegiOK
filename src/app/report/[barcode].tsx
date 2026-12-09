import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Linking, StyleSheet } from 'react-native';

import { AppText, Button, Card, Row, Screen } from '@/components/ui';
import { VerdictSummary } from '@/components/verdict';
import { tagLabel } from '@/lib/allergens';
import { sameBarcode } from '@/lib/barcode';
import { checkProduct, offCheckInput } from '@/lib/check';
import { newId, newProduct, upsertProduct } from '@/lib/data';
import { formatDate } from '@/lib/i18n';
import { offProductPage } from '@/lib/off';
import type { Lang, OffProduct } from '@/lib/types';
import { useData, useT } from '@/store/data-provider';
import { lookupProduct } from '@/store/lookup';

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'notFound' }
  | { status: 'found'; product: OffProduct };

function ingredientsFor(product: OffProduct, lang: Lang): string {
  const { hr, en, other } = product.ingredients;
  return lang === 'hr' ? hr || other || en : en || other || hr;
}

export default function ReportScreen() {
  const { barcode = '' } = useLocalSearchParams<{ barcode: string }>();
  const t = useT();
  const { data, update } = useData();
  const lang = data.settings.language;
  const [attempt, setAttempt] = useState(0);
  const requestKey = `${barcode}#${attempt}`;
  const [response, setResponse] = useState<{ key: string; state: State } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    lookupProduct(barcode, controller.signal)
      .then((found) =>
        setResponse({ key: requestKey, state: found ? { status: 'found', product: found } : { status: 'notFound' } }),
      )
      .catch(() => {
        if (!controller.signal.aborted) setResponse({ key: requestKey, state: { status: 'error' } });
      });
    return () => controller.abort();
  }, [barcode, requestKey]);

  // A response for an earlier barcode or attempt counts as still loading.
  const state: State = response?.key === requestKey ? response.state : { status: 'loading' };

  const product = state.status === 'found' ? state.product : null;
  const result = useMemo(
    () => (product ? checkProduct(offCheckInput(product), data.settings.enabledAllergens, data.customAlerts) : null),
    [product, data.settings.enabledAllergens, data.customAlerts],
  );
  const saved = data.products.find((p) => sameBarcode(p.barcode, barcode));
  // Reusing one id makes a quick second tap on Save update the same entry instead of adding another.
  const createdId = useRef<string | null>(null);

  const save = () => {
    if (!product) {
      router.navigate({ pathname: '/product/[id]', params: { id: 'new', barcode } });
      return;
    }
    const created = newProduct({
      id: (createdId.current ??= newId()),
      name: product.name || t('report.unnamed'),
      barcode,
      lastCheck: result,
    });
    update((current) =>
      current.products.some((p) => p.id !== created.id && sameBarcode(p.barcode, barcode))
        ? current
        : upsertProduct(current, created),
    );
    router.navigate({ pathname: '/product/[id]', params: { id: created.id } });
  };

  const actions = (
    <Row>
      {saved ? (
        <Button
          title={t('report.openSaved')}
          variant="secondary"
          onPress={() => router.push({ pathname: '/product/[id]', params: { id: saved.id } })}
        />
      ) : state.status === 'found' || state.status === 'notFound' ? (
        <Button title={t('report.save')} onPress={save} />
      ) : null}
      <Button title={t('report.scanAgain')} variant="secondary" onPress={() => router.navigate('/')} />
    </Row>
  );

  if (state.status === 'loading') {
    return (
      <Screen>
        <AppText variant="muted">{t('report.loading')}</AppText>
      </Screen>
    );
  }

  if (state.status === 'error' || state.status === 'notFound') {
    return (
      <Screen>
        <AppText variant="heading">{barcode}</AppText>
        <AppText>{t(state.status === 'error' ? 'report.error' : 'report.notFound')}</AppText>
        {state.status === 'error' ? (
          <Row>
            <Button title={t('report.retry')} onPress={() => setAttempt((n) => n + 1)} />
          </Row>
        ) : null}
        {actions}
      </Screen>
    );
  }

  const { product: found } = state;
  const ingredients = ingredientsFor(found, lang);
  const listTags = (tags: string[]) => (tags.length ? tags.map((tag) => tagLabel(tag, lang)).join(', ') : t('report.none'));

  return (
    <Screen>
      <Row style={styles.header}>
        {found.imageUrl ? <Image source={found.imageUrl} style={styles.image} contentFit="contain" /> : null}
        <Card style={styles.headerText}>
          <AppText variant="title">{found.name || t('report.unnamed')}</AppText>
          {found.brands ? <AppText variant="muted">{found.brands}</AppText> : null}
          <AppText variant="small">{barcode}</AppText>
        </Card>
      </Row>

      {result ? (
        <Card>
          <VerdictSummary result={result} />
        </Card>
      ) : null}

      {actions}

      <Card>
        <AppText variant="heading">{t('report.labelAllergens')}</AppText>
        <AppText>{listTags(found.allergenTags)}</AppText>
        <AppText variant="heading">{t('report.labelTraces')}</AppText>
        <AppText>{listTags(found.traceTags)}</AppText>
      </Card>

      <Card>
        <AppText variant="heading">{t('report.ingredients')}</AppText>
        <AppText>{ingredients || t('report.noIngredients')}</AppText>
        {found.lastModified ? (
          <AppText variant="small">{t('report.updated', { date: formatDate(found.lastModified * 1000, lang) })}</AppText>
        ) : null}
      </Card>

      <AppText variant="small">{t('disclaimer')}</AppText>
      <Row>
        <Button
          small
          variant="secondary"
          title={t('report.viewOnOff')}
          onPress={() => Linking.openURL(offProductPage(barcode))}
        />
      </Row>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'stretch', flexWrap: 'nowrap' },
  image: { width: 96, height: 120, borderRadius: 8 },
  headerText: { flex: 1 },
});
