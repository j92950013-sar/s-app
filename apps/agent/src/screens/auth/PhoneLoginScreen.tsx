import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { AuthStackScreenProps } from '../../types/navigation';
import { ScreenWrapper } from '../../components/layout';
import { Input, Button } from '../../components/ui';
import { colors, typography, spacing } from '../../theme';

export const PhoneLoginScreen: React.FC<AuthStackScreenProps<'PhoneLogin'>> = ({
  navigation,
}) => {
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOTP = () => {
    // TODO: Implement OTP sending logic
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigation.navigate('OTPVerify', { phone });
    }, 1000);
  };

  return (
    <ScreenWrapper scroll>
      <View style={styles.container}>
        <Text style={styles.title}>Enter Phone Number</Text>
        <Text style={styles.description}>
          We'll send you a verification code to confirm your identity
        </Text>

        <View style={styles.form}>
          <Input
            label="Mobile Number"
            placeholder="+91 9876543210"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            required
            autoFocus
          />

          <Button
            title="Send OTP"
            onPress={handleSendOTP}
            loading={isLoading}
            disabled={phone.length < 10}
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
