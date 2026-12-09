import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable } from 'react-native';

import { RecheckRow } from '@/components/recheck-status';
import { AppText, Button, Card, Field, Row, Screen } from '@/components/ui';
import { collator, formatPrice } from '@/lib/i18n';
import { normalize } from '@/lib/normalize';
import { useData, useT } from '@/store/data-provider';
import { useRecheck } from '@/store/lookup';

export default function ProductsScreen() {
  const t = useT();
  const { data } = useData();
  const lang = data.settings.language;
  const { recheck, status } = useRecheck();
  const [query, setQuery] = useState('');

  const products = useMemo(() => {
    const needle = normalize(query);
    return data.products
      .filter((p) => !needle || normalize(`${p.name} ${p.whereToBuy}`).includes(needle))
      .sort((a, b) => collator(lang).compare(a.name, b.name));
  }, [data.products, query, lang]);

  return (
    <Screen>
      <Row>
        <AppText variant="title" style={{ flex: 1 }}>
          {t('tab.products')}
        </AppText>
        <Button
          small
          title={t('products.add')}
          onPress={() => router.push({ pathname: '/product/[id]', params: { id: 'new' } })}
        />
      </Row>

      {data.products.length ? (
        <Field label={t('products.search')} value={query} onChangeText={setQuery} autoCorrect={false} />
      ) : (
        <AppText variant="muted">{t('products.empty')}</AppText>
      )}
      {data.products.length && !products.length ? <AppText variant="muted">{t('products.noMatches')}</AppText> : null}

      {products.map((product) => {
        const details = [product.whereToBuy, product.price !== null ? formatPrice(product.price, product.currency, lang) : '']
          .filter(Boolean)
          .join(' · ');
        return (
          <Pressable
            key={product.id}
            accessibilityRole="button"
            onPress={() => router.push({ pathname: '/product/[id]', params: { id: product.id } })}>
            <Card>
              <AppText variant="heading">{product.name}</AppText>
              {details ? <AppText variant="muted">{details}</AppText> : null}
              {product.note ? (
                <AppText variant="muted" numberOfLines={2}>
                  {product.note}
                </AppText>
              ) : null}
              <RecheckRow product={product} status={status[product.id]} onRecheck={() => recheck(product)} />
            </Card>
          </Pressable>
        );
      })}
    </Screen>
  );
}
