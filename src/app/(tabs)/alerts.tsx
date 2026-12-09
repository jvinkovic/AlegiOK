import { router } from 'expo-router';
import { useState } from 'react';
import { Linking, Platform, Switch } from 'react-native';

import { confirm } from '@/components/confirm';
import { AppText, Button, Card, Field, Row, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { ALLERGENS } from '@/lib/allergens';
import { customAlertName } from '@/lib/check';
import { newId, parseTerms, removeCustomAlert, setLanguage, toggleAllergen, upsertCustomAlert } from '@/lib/data';
import { OFF_HOME } from '@/lib/off';
import type { CustomAlert, Lang } from '@/lib/types';
import { useData, useT } from '@/store/data-provider';

const LANGUAGES: { lang: Lang; label: string }[] = [
  { lang: 'en', label: 'English' },
  { lang: 'hr', label: 'Hrvatski' },
];

export default function AlertsScreen() {
  const t = useT();
  const theme = useTheme();
  const { data, update, clear } = useData();
  const lang = data.settings.language;
  const enabled = new Set(data.settings.enabledAllergens);

  const clearAll = async () => {
    if (await confirm(t('settings.clearConfirm'), t('settings.clear'), t('common.cancel'))) await clear();
  };

  return (
    <Screen>
      <AppText variant="title">{t('alerts.allergensTitle')}</AppText>
      <AppText variant="muted">{t('alerts.allergensHint')}</AppText>
      <Card>
        {ALLERGENS.map((allergen) => (
          <Row key={allergen.id} style={{ justifyContent: 'space-between', flexWrap: 'nowrap' }}>
            <AppText style={{ flex: 1 }}>{allergen.name[lang]}</AppText>
            <Switch
              accessibilityLabel={allergen.name[lang]}
              value={enabled.has(allergen.id)}
              onValueChange={(on) => update((current) => toggleAllergen(current, allergen.id, on))}
              trackColor={{ true: theme.primary }}
            />
          </Row>
        ))}
      </Card>

      <CustomAlerts />

      <AppText variant="heading">{t('settings.language')}</AppText>
      <Row>
        {LANGUAGES.map((option) => (
          <Button
            key={option.lang}
            small
            title={option.label}
            variant={option.lang === lang ? 'primary' : 'secondary'}
            onPress={() => update((current) => setLanguage(current, option.lang))}
          />
        ))}
      </Row>

      <AppText variant="heading">{t('settings.privacyTitle')}</AppText>
      <AppText variant="muted">{t('settings.privacy')}</AppText>
      {Platform.OS === 'web' ? <AppText variant="muted">{t('settings.privacyWeb')}</AppText> : null}
      <Row>
        <Button small variant="secondary" title={t('privacy.title')} onPress={() => router.push('/privacy')} />
        <Button small variant="danger" title={t('settings.clear')} onPress={clearAll} />
      </Row>
      <AppText variant="small" onPress={() => Linking.openURL(OFF_HOME)}>
        {t('settings.credit')}
      </AppText>
    </Screen>
  );
}

function CustomAlerts() {
  const t = useT();
  const { data, update } = useData();
  const lang = data.settings.language;
  const [editingId, setEditingId] = useState<string | null>(null);
  const [nameEn, setNameEn] = useState('');
  const [nameHr, setNameHr] = useState('');
  const [terms, setTerms] = useState('');
  const [error, setError] = useState('');

  const resetForm = () => {
    setEditingId(null);
    setNameEn('');
    setNameHr('');
    setTerms('');
    setError('');
  };

  const startEdit = (alert: CustomAlert) => {
    setEditingId(alert.id);
    setNameEn(alert.nameEn);
    setNameHr(alert.nameHr);
    setTerms(alert.terms.join(', '));
    setError('');
  };

  const submit = () => {
    if (!nameEn.trim() && !nameHr.trim()) {
      setError(t('alerts.nameRequired'));
      return;
    }
    const alert: CustomAlert = {
      id: editingId ?? newId(),
      nameEn: nameEn.trim(),
      nameHr: nameHr.trim(),
      terms: parseTerms(terms),
    };
    update((current) => upsertCustomAlert(current, alert));
    resetForm();
  };

  const remove = async (alert: CustomAlert) => {
    if (!(await confirm(t('alerts.removeConfirm'), t('alerts.remove'), t('common.cancel')))) return;
    update((current) => removeCustomAlert(current, alert.id));
    if (editingId === alert.id) resetForm();
  };

  return (
    <>
      <AppText variant="title">{t('alerts.customTitle')}</AppText>
      <AppText variant="muted">{t('alerts.customHint')}</AppText>
      <Card>
        {data.customAlerts.length ? null : <AppText variant="muted">{t('alerts.noCustom')}</AppText>}
        {data.customAlerts.map((alert) => (
          <Row key={alert.id} style={{ justifyContent: 'space-between' }}>
            <AppText style={{ flex: 1 }}>
              {customAlertName(alert)[lang]}
              {alert.terms.length ? <AppText variant="muted"> ({alert.terms.join(', ')})</AppText> : null}
            </AppText>
            <Button small variant="secondary" title={t('alerts.edit')} onPress={() => startEdit(alert)} />
            <Button small variant="danger" title={t('alerts.remove')} onPress={() => remove(alert)} />
          </Row>
        ))}
      </Card>
      <Card>
        <Field label={t('alerts.nameEn')} value={nameEn} onChangeText={setNameEn} placeholder="Carmine" />
        <Field label={t('alerts.nameHr')} value={nameHr} onChangeText={setNameHr} placeholder="Karmin" />
        <Field
          label={t('alerts.terms')}
          value={terms}
          onChangeText={setTerms}
          placeholder="E120, košenil"
          autoCapitalize="none"
          error={error}
        />
        <Row>
          <Button title={editingId ? t('alerts.update') : t('alerts.add')} onPress={submit} />
          {editingId ? <Button variant="secondary" title={t('alerts.cancelEdit')} onPress={resetForm} /> : null}
        </Row>
      </Card>
    </>
  );
}
