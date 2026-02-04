import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { AuthStackScreenProps } from '../../types/navigation';
import { ScreenWrapper } from '../../components/layout';
import { Input, Button } from '../../components/ui';
import { colors, typography, spacing } from '../../theme';
import { useAuthStore } from '../../stores';

export const OTPVerifyScreen: React.FC<AuthStackScreenProps<'OTPVerify'>> = ({
  route,
  navigation,
}) => {
  const { phone } = route.params;
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const login = useAuthStore((state) => state.login);

  const handleVerifyOTP = () => {
    // TODO: Implement OTP verification logic
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);

      // Mock login
      login(
        {
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
        },
        {
          id: '1',
          role: 'agent',
          phone,
          phoneVerified: true,
          firstName: 'Test',
          fullName: 'Test Agent',
          agentCode: 'CIT-AG-00001',
          agentRank: 'bronze',
          emailVerified: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      );
    }, 1000);
  };

  return (
    <ScreenWrapper scroll>
      <View style={styles.container}>
        <Text style={styles.title}>Enter Verification Code</Text>
        <Text style={styles.description}>
          We've sent a 6-digit code to{'\n'}
          <Text style={styles.phone}>{phone}</Text>
        </Text>

        <View style={styles.form}>
          <Input
            label="OTP Code"
            placeholder="123456"
            keyboardType="number-pad"
            value={otp}
            onChangeText={setOtp}
            maxLength={6}
            required
            autoFocus
          />

          <Button
            title="Verify & Continue"
            onPress={handleVerifyOTP}
            loading={isLoading}
            disabled={otp.length !== 6}
            style={styles.button}
          />

          <Button
            title="Resend Code"
            variant="ghost"
            onPress={() => {}}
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
  phone: {
    color: colors.navy,
    fontWeight: '600',
  },
  form: {
    gap: spacing.lg,
  },
  button: {
    marginTop: spacing.lg,
  },
});
