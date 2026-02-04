import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { MainTabsScreenProps } from '../../types/navigation';
import { ScreenWrapper } from '../../components/layout';
import { Card } from '../../components/ui';
import { colors, typography, spacing } from '../../theme';

export const ReferralTreeScreen: React.FC<MainTabsScreenProps<'ReferralTree'>> = () => {
  return (
    <ScreenWrapper scroll>
      <Text style={styles.title}>My Network</Text>

      <Card>
        <Text style={styles.placeholder}>Your referral tree will appear here</Text>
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
    padding: spacing.xl,
  },
});
