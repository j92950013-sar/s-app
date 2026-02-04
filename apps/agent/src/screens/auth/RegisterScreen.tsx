import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { AuthStackScreenProps } from '../../types/navigation';
import { ScreenWrapper } from '../../components/layout';
import { Input, Button } from '../../components/ui';
import { colors, typography, spacing } from '../../theme';

export const RegisterScreen: React.FC<AuthStackScreenProps<'Register'>> = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = () => {
    // TODO: Implement registration logic
    console.log('Register:', { firstName, lastName, email });
  };

  return (
    <ScreenWrapper scroll>
      <View style={styles.container}>
        <Text style={styles.title}>Complete Your Profile</Text>
        <Text style={styles.description}>
          Tell us a bit about yourself to get started
        </Text>

        <View style={styles.form}>
          <Input
            label="First Name"
            placeholder="John"
            value={firstName}
            onChangeText={setFirstName}
            required
            autoFocus
          />

          <Input
            label="Last Name"
            placeholder="Doe"
            value={lastName}
            onChangeText={setLastName}
          />

          <Input
            label="Email Address"
            placeholder="john@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            required
          />

          <Button
            title="Create Account"
            onPress={handleRegister}
            loading={isLoading}
            style={styles.button}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: spacing.xxxl,
  },
  title: {
    fontFamily: typography.heading.fontFamily,
    fontSize: typography.heading.h2.fontSize,
    lineHeight: typography.heading.h2.lineHeight,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: typography.body.regular.fontSize,
    lineHeight: typography.body.regular.lineHeight * 1.5,
    color: colors.textSecondary,
    marginBottom: spacing.xxxl,
  },
  form: {
    gap: spacing.lg,
  },
  button: {
    marginTop: spacing.lg,
  },
});
