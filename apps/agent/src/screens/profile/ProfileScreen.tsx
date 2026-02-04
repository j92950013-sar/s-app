import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenWrapper } from '../../components/layout';
import { Card, Button } from '../../components/ui';
import { colors, typography, spacing } from '../../theme';
import { useAuthStore } from '../../stores';

export const ProfileScreen: React.FC = () => {
  const { user, logout } = useAuthStore();

  return (
    <ScreenWrapper scroll>
      <Text style={styles.title}>Profile</Text>

      <Card>
        <Text style={styles.name}>{user?.fullName || 'Agent Name'}</Text>
        <Text style={styles.detail}>{user?.phone || 'Phone not available'}</Text>
        <Text style={styles.detail}>{user?.email || 'Email not added'}</Text>
      </Card>

      <Button title="Logout" variant="danger" onPress={logout} style={styles.button} />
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
  name: {
    fontSize: typography.heading.h3.fontSize,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  detail: {
    fontSize: typography.body.regular.fontSize,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  button: {
    marginTop: spacing.xl,
  },
});
