import type { ReactNode } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type TextProps,
  type ViewStyle,
} from 'react-native';

import { MaxContentWidth, Spacing, type Palette } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function Screen({ children }: { children: ReactNode }) {
  const theme = useTheme();
  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.screenContent}
      keyboardShouldPersistTaps="handled">
      <View style={styles.screenInner}>{children}</View>
    </ScrollView>
  );
}

type TextVariant = 'title' | 'heading' | 'body' | 'muted' | 'small' | 'error';

export function AppText({ variant = 'body', style, ...rest }: TextProps & { variant?: TextVariant }) {
  const theme = useTheme();
  return <Text style={[textStyle(variant, theme), style]} {...rest} />;
}

function textStyle(variant: TextVariant, theme: Palette) {
  switch (variant) {
    case 'title':
      return { color: theme.text, fontSize: 22, fontWeight: '700' as const };
    case 'heading':
      return { color: theme.text, fontSize: 17, fontWeight: '700' as const };
    case 'muted':
      return { color: theme.textMuted, fontSize: 14, lineHeight: 20 };
    case 'small':
      return { color: theme.textMuted, fontSize: 12, lineHeight: 16 };
    case 'error':
      return { color: theme.danger, fontSize: 14 };
    default:
      return { color: theme.text, fontSize: 16, lineHeight: 22 };
  }
}

type ButtonVariant = 'primary' | 'secondary' | 'danger';

export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled,
  small,
  style,
}: {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  small?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const background = variant === 'primary' ? theme.primary : variant === 'danger' ? theme.danger : theme.secondary;
  const color = variant === 'secondary' ? theme.secondaryText : theme.primaryText;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        small && styles.buttonSmall,
        { backgroundColor: background, opacity: disabled ? 0.5 : pressed ? 0.8 : 1 },
        style,
      ]}>
      <Text style={[styles.buttonText, small && styles.buttonTextSmall, { color }]}>{title}</Text>
    </Pressable>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const theme = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }, style]}>{children}</View>
  );
}

export function Field({ label, error, style, ...input }: TextInputProps & { label: string; error?: string }) {
  const theme = useTheme();
  return (
    <View style={styles.field}>
      <AppText variant="muted">{label}</AppText>
      <TextInput
        placeholderTextColor={theme.textMuted}
        style={[
          styles.input,
          input.multiline && styles.inputMultiline,
          { color: theme.text, backgroundColor: theme.input, borderColor: error ? theme.danger : theme.border },
          style,
        ]}
        {...input}
      />
      {error ? <AppText variant="error">{error}</AppText> : null}
    </View>
  );
}

export function Row({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.row, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  screenContent: { flexGrow: 1, padding: Spacing.lg, paddingBottom: Spacing.xl * 2 },
  screenInner: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', gap: Spacing.lg },
  button: {
    minHeight: 44,
    paddingHorizontal: Spacing.lg,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSmall: { minHeight: 34, paddingHorizontal: Spacing.md, borderRadius: 8 },
  buttonText: { fontSize: 16, fontWeight: '600' },
  buttonTextSmall: { fontSize: 14 },
  card: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 12, padding: Spacing.lg, gap: Spacing.sm },
  field: { gap: Spacing.xs },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: Spacing.md,
    paddingVertical: Platform.select({ ios: Spacing.md, default: Spacing.sm }),
    fontSize: 16,
  },
  inputMultiline: { minHeight: 80, textAlignVertical: 'top' },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, flexWrap: 'wrap' },
});
