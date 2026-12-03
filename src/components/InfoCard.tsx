import type { PropsWithChildren } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';

export function InfoCard({ children }: PropsWithChildren) {
  return <View style={styles.card}>{children}</View>;
}

type InfoRowProps = {
  label: string;
  value: string;
  selectable?: boolean;
};

export function InfoRow({ label, selectable = false, value }: InfoRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text selectable={selectable} style={styles.value}>
        {value}
      </Text>
    </View>
  );
}

type NoticeProps = {
  message: string;
  tone?: 'error' | 'info';
};

export function Notice({ message, tone = 'info' }: NoticeProps) {
  return (
    <View
      accessibilityLiveRegion="polite"
      style={[styles.notice, tone === 'error' ? styles.errorNotice : styles.infoNotice]}
    >
      <Text style={[styles.noticeText, tone === 'error' && styles.errorText]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 22,
    backgroundColor: colors.surface,
  },
  row: {
    gap: 5,
  },
  label: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '600',
  },
  value: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 23,
    flexShrink: 1,
  },
  notice: {
    padding: 14,
    borderRadius: 14,
  },
  infoNotice: {
    backgroundColor: colors.subtle,
  },
  errorNotice: {
    backgroundColor: colors.errorBackground,
  },
  noticeText: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 20,
  },
  errorText: {
    color: colors.error,
  },
});
