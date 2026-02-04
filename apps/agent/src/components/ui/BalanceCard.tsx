import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Eye, EyeOff, MoreVertical } from 'lucide-react-native';
import { colors, spacing, typography } from '../../theme';

interface BalanceCardProps {
  title: string;
  balance: string;
  accountType?: string;
  onMenuPress?: () => void;
}

export const BalanceCard: React.FC<BalanceCardProps> = ({
  title,
  balance,
  accountType,
  onMenuPress,
}) => {
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);

  const toggleBalanceVisibility = () => {
    setIsBalanceVisible(!isBalanceVisible);
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <TouchableOpacity onPress={onMenuPress} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <MoreVertical size={20} color={colors.white} />
        </TouchableOpacity>
      </View>

      {accountType && <Text style={styles.accountType}>{accountType}</Text>}

      <View style={styles.balanceContainer}>
        <Text style={styles.balance}>
          {isBalanceVisible ? balance : '₹ ••••••'}
        </Text>
        <TouchableOpacity
          onPress={toggleBalanceVisibility}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          {isBalanceVisible ? (
            <Eye size={24} color={colors.white} />
          ) : (
            <EyeOff size={24} color={colors.white} />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.brandBlue,
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: typography.body.small.fontSize,
    lineHeight: typography.body.small.lineHeight,
    color: colors.white,
    opacity: 0.9,
  },
  accountType: {
    fontSize: typography.body.small.fontSize,
    lineHeight: typography.body.small.lineHeight,
    color: colors.white,
    opacity: 0.8,
    marginBottom: spacing.sm,
  },
  balanceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  balance: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.white,
    letterSpacing: 0.5,
  },
});
