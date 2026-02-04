import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import type { AuthStackScreenProps } from '../../types/navigation';
import { ScreenWrapper } from '../../components/layout';
import { Button } from '../../components/ui';
import { colors, typography, spacing } from '../../theme';

export const WelcomeScreen: React.FC<AuthStackScreenProps<'Welcome'>> = ({ navigation }) => {
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.logo}>CITADEL</Text>
          <Text style={styles.subtitle}>Agent Onboarding Platform</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>Welcome</Text>
          <Text style={styles.description}>
            Onboard high-net-worth investors with confidence. Manage your network, track
            commissions, and grow your business.
          </Text>
        </View>

        <View style={styles.footer}>
          <Button
            title="Get Started"
            onPress={() => navigation.navigate('PhoneLogin')}
          />
          <Text style={styles.footerText}>
            By continuing, you agree to our Terms & Conditions
          </Text>
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    paddingTop: spacing.xxxl * 2,
  },
  logo: {
    fontFamily: typography.heading.fontFamily,
    fontSize: 32,
    fontWeight: '700',
    color: colors.navy,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: typography.body.small.fontSize,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    letterSpacing: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  title: {
    fontFamily: typography.heading.fontFamily,
    fontSize: typography.heading.h1.fontSize,
    lineHeight: typography.heading.h1.lineHeight,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  description: {
    fontSize: typography.body.regular.fontSize,
    lineHeight: typography.body.regular.lineHeight * 1.5,
    color: colors.textSecondary,
  },
  footer: {
    paddingBottom: spacing.xl,
  },
  footerText: {
    fontSize: typography.body.small.fontSize,
    color: colors.textTertiary,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});
