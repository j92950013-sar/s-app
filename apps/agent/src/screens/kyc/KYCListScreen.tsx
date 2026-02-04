import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { MainTabsScreenProps } from '../../types/navigation';
import { ScreenWrapper } from '../../components/layout';
import { Card } from '../../components/ui';
import { colors, typography, spacing } from '../../theme';

export const KYCListScreen: React.FC<MainTabsScreenProps<'KYCList'>> = () => {
  return (
    <ScreenWrapper scroll>
      <Text style={styles.title}>KYC Sessions</Text>

      <Card>
        <Text style={styles.placeholder}>No KYC sessions yet</Text>
        <Text style={styles.subPlaceholder}>
          Tap "Start New KYC" on the dashboard to begin
        </Text>
      </Card>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  title: {
    fontFamily: typography.heading.fontFamily,
    fontSize: typography.heading.h2.fontSize,
    lineHeight: typography.heading.h2.lineHeight,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  placeholder: {
    textAlign: 'center',
    color: colors.textSecondary,
    fontSize: typography.body.regular.fontSize,
    padding: spacing.xl,
  },
  subPlaceholder: {
    textAlign: 'center',
    color: colors.textTertiary,
    fontSize: typography.body.small.fontSize,
    paddingBottom: spacing.xl,
  },
});
