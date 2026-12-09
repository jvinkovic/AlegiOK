import type { Verdict } from '@/lib/types';

export const Colors = {
  light: {
    text: '#11181C',
    textMuted: '#5F6B73',
    background: '#F4F6F8',
    card: '#FFFFFF',
    border: '#D8DEE3',
    primary: '#1565C0',
    primaryText: '#FFFFFF',
    secondary: '#E3EAF2',
    secondaryText: '#11181C',
    danger: '#C62828',
    input: '#FFFFFF',
  },
  dark: {
    text: '#ECEDEE',
    textMuted: '#9BA5AD',
    background: '#0F1214',
    card: '#1A1F23',
    border: '#2E363C',
    primary: '#64A5F0',
    primaryText: '#0F1214',
    secondary: '#26303A',
    secondaryText: '#ECEDEE',
    danger: '#EF6B6B',
    input: '#14191C',
  },
} as const;

export type Palette = { [K in keyof typeof Colors.light]: string };

export const VerdictColors: Record<Verdict | 'unknown', { background: string; text: string }> = {
  safe: { background: '#2E7D32', text: '#FFFFFF' },
  caution: { background: '#F9A825', text: '#1B1B1B' },
  avoid: { background: '#C62828', text: '#FFFFFF' },
  unknown: { background: '#78909C', text: '#FFFFFF' },
};

export const Spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 } as const;

export const MaxContentWidth = 720;
