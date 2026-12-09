import { StyleSheet, Text, View } from 'react-native';

import { Spacing, VerdictColors } from '@/constants/theme';
import type { StringKey } from '@/lib/i18n';
import type { CheckResult, Verdict } from '@/lib/types';
import { useLang, useT } from '@/store/data-provider';

import { AppText } from './ui';

export function VerdictBadge({ verdict, large }: { verdict: Verdict | null; large?: boolean }) {
  const t = useT();
  const colors = VerdictColors[verdict ?? 'unknown'];
  const label = verdict ? t(`verdict.${verdict}`) : t('verdict.notChecked');
  return (
    <View style={[styles.badge, large && styles.badgeLarge, { backgroundColor: colors.background }]}>
      <Text style={[styles.badgeText, large && styles.badgeTextLarge, { color: colors.text }]}>{label}</Text>
    </View>
  );
}

function infoKey(result: CheckResult, hasTraces: boolean): StringKey {
  if (result.verdict === 'avoid') return 'verdict.avoidInfo';
  if (result.noAlerts) return 'verdict.noAlertsInfo';
  if (hasTraces) return 'verdict.cautionInfo';
  if (result.noData) return 'verdict.noDataInfo';
  return 'verdict.safeInfo';
}

/** Badge, one-line explanation and the matched allergens split into "contains" and "may contain". */
export function VerdictSummary({ result }: { result: CheckResult }) {
  const t = useT();
  const lang = useLang();
  const declared = result.hits.filter((h) => !h.trace).map((h) => h.name[lang]);
  const traces = result.hits.filter((h) => h.trace).map((h) => h.name[lang]);
  const info = t(infoKey(result, traces.length > 0));

  return (
    <View style={styles.summary}>
      <VerdictBadge verdict={result.verdict} large />
      <AppText>{info}</AppText>
      {declared.length ? (
        <AppText>
          <AppText style={styles.bold}>{t('report.contains')}: </AppText>
          {declared.join(', ')}
        </AppText>
      ) : null}
      {traces.length ? (
        <AppText>
          <AppText style={styles.bold}>{t('report.mayContain')}: </AppText>
          {traces.join(', ')}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', paddingHorizontal: Spacing.sm, paddingVertical: 2, borderRadius: 6 },
  badgeLarge: { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, borderRadius: 10 },
  badgeText: { fontSize: 13, fontWeight: '700' },
  badgeTextLarge: { fontSize: 22 },
  summary: { gap: Spacing.sm },
  bold: { fontWeight: '700' },
});
