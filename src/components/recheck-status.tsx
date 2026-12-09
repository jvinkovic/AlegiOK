import { formatDate } from '@/lib/i18n';
import type { SavedProduct } from '@/lib/types';
import { useLang, useT } from '@/store/data-provider';
import type { RecheckStatus } from '@/store/lookup';

import { AppText, Button, Row } from './ui';
import { VerdictBadge } from './verdict';

/** Last verdict, when it was checked and the one-tap Recheck button for a saved product. */
export function RecheckRow({
  product,
  status,
  onRecheck,
}: {
  product: SavedProduct;
  status: RecheckStatus | undefined;
  onRecheck: () => void;
}) {
  const t = useT();
  const lang = useLang();
  const checkedAt = product.lastCheck?.checkedAt;
  return (
    <>
      <Row>
        <VerdictBadge verdict={product.lastCheck?.verdict ?? null} />
        {checkedAt ? (
          <AppText variant="small">{t('products.checkedOn', { date: formatDate(checkedAt, lang) })}</AppText>
        ) : null}
        {product.barcode ? (
          <Button
            small
            variant="secondary"
            title={status === 'checking' ? t('products.checking') : t('products.recheck')}
            disabled={status === 'checking'}
            onPress={onRecheck}
          />
        ) : null}
      </Row>
      {status === 'notFound' ? <AppText variant="error">{t('products.notFound')}</AppText> : null}
      {status === 'error' ? <AppText variant="error">{t('products.recheckError')}</AppText> : null}
    </>
  );
}
