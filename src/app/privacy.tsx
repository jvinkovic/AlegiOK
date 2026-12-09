import { Stack } from 'expo-router';
import { Fragment } from 'react';
import { Linking } from 'react-native';

import { AppText, Screen } from '@/components/ui';
import { formatDate } from '@/lib/i18n';
import { PRIVACY_CONTACT, PRIVACY_POLICY, PRIVACY_UPDATED } from '@/lib/privacy';
import { useLang, useT } from '@/store/data-provider';

export default function PrivacyScreen() {
  const t = useT();
  const lang = useLang();
  return (
    <Screen>
      <Stack.Screen options={{ title: t('privacy.title') }} />
      <AppText variant="small">{t('privacy.updated', { date: formatDate(PRIVACY_UPDATED, lang) })}</AppText>
      {PRIVACY_POLICY[lang].map((section) => (
        <Fragment key={section.heading}>
          <AppText variant="heading">{section.heading}</AppText>
          <AppText>{section.body}</AppText>
        </Fragment>
      ))}
      <AppText variant="heading">{t('privacy.contact')}</AppText>
      <AppText onPress={() => Linking.openURL(PRIVACY_CONTACT)}>{PRIVACY_CONTACT}</AppText>
    </Screen>
  );
}
