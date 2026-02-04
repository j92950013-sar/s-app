import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { colors, typography, spacing } from '../../theme';

// Types for trade data
interface Fund {
  id: string;
  name: string;
  symbol: string;
  price: string;
  change: number;
  changePercent: string;
}

interface Transaction {
  id: string;
  type: 'buy' | 'sell' | 'sip';
  fundName: string;
  amount: string;
  units: string;
  date: string;
  status: 'completed' | 'pending';
}

interface MarketInsight {
  id: string;
  title: string;
  category: string;
  timestamp: string;
}

export const PerformanceScreen: React.FC = () => {
  // Mock data for demonstration
  const popularFunds: Fund[] = [
    {
      id: '1',
      name: 'HDFC Equity Fund',
      symbol: 'HDFCEQ',
      price: '₹1,245.80',
      change: 28.50,
      changePercent: '+2.34%',
    },
    {
      id: '2',
      name: 'HDFC Balanced Advantage',
      symbol: 'HDFCBAL',
      price: '₹892.35',
      change: 12.45,
      changePercent: '+1.42%',
    },
    {
      id: '3',
      name: 'HDFC Index Fund NIFTY 50',
      symbol: 'HDFCNF50',
      price: '₹2,156.90',
      change: -15.30,
      changePercent: '-0.70%',
    },
    {
      id: '4',
      name: 'HDFC Mid-Cap Opportunities',
      symbol: 'HDFCMID',
      price: '₹1,678.25',
      change: 42.80,
      changePercent: '+2.62%',
    },
  ];

  const recentTransactions: Transaction[] = [
    {
      id: '1',
      type: 'buy',
      fundName: 'HDFC Equity Fund',
      amount: '₹50,000',
      units: '40.15',
      date: '04 Feb 2026',
      status: 'completed',
    },
    {
      id: '2',
      type: 'sip',
      fundName: 'HDFC Balanced Advantage',
      amount: '₹10,000',
      units: '11.21',
      date: '01 Feb 2026',
      status: 'completed',
    },
    {
      id: '3',
      type: 'sell',
      fundName: 'HDFC Index Fund NIFTY 50',
      amount: '₹25,000',
      units: '11.59',
      date: '28 Jan 2026',
      status: 'completed',
    },
    {
      id: '4',
      type: 'buy',
      fundName: 'HDFC Mid-Cap Opportunities',
      amount: '₹30,000',
      units: '17.88',
      date: '25 Jan 2026',
      status: 'pending',
    },
  ];

  const marketInsights: MarketInsight[] = [
    {
      id: '1',
      title: 'Markets Rally on Positive Economic Data',
      category: 'Market News',
      timestamp: '2 hours ago',
    },
    {
      id: '2',
      title: 'Top 5 Mid-Cap Funds for Long-Term Growth',
      category: 'Investment Tips',
      timestamp: '5 hours ago',
    },
    {
      id: '3',
      title: 'Understanding Tax Benefits of ELSS Funds',
      category: 'Tax Planning',
      timestamp: '1 day ago',
    },
  ];

  const handleQuickAction = (action: string) => {
    console.log(`Quick action: ${action}`);
  };

  const handleFundPress = (fundId: string) => {
    console.log(`Fund pressed: ${fundId}`);
  };

  const handleTransactionPress = (transactionId: string) => {
    console.log(`Transaction pressed: ${transactionId}`);
  };

  const handleInsightPress = (insightId: string) => {
    console.log(`Insight pressed: ${insightId}`);
  };

  return (
    <ScreenWrapper scroll>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Trade</Text>
        <Text style={styles.subtitle}>Invest in India's Top Funds</Text>
      </View>

      {/* Quick Trade Actions */}
      <View style={styles.quickActionsSection}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleQuickAction('buy')}
          activeOpacity={0.7}
        >
          <View style={styles.iconContainer}>
            <Text style={styles.iconText}>↗</Text>
          </View>
          <Text style={styles.actionLabel}>Buy</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleQuickAction('sell')}
          activeOpacity={0.7}
        >
          <View style={styles.iconContainer}>
            <Text style={styles.iconText}>↘</Text>
          </View>
          <Text style={styles.actionLabel}>Sell</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleQuickAction('sip')}
          activeOpacity={0.7}
        >
          <View style={styles.iconContainer}>
            <Text style={styles.iconText}>⟳</Text>
          </View>
          <Text style={styles.actionLabel}>SIP</Text>
        </TouchableOpacity>
      </View>

      {/* Market Overview - Popular Funds */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular Funds</Text>
        <View style={styles.fundsContainer}>
          {popularFunds.map((fund) => (
            <TouchableOpacity
              key={fund.id}
              style={styles.fundCard}
              onPress={() => handleFundPress(fund.id)}
              activeOpacity={0.7}
            >
              <View style={styles.fundHeader}>
                <View style={styles.fundInfo}>
                  <Text style={styles.fundName}>{fund.name}</Text>
                  <Text style={styles.fundSymbol}>{fund.symbol}</Text>
                </View>
              </View>
              <View style={styles.fundPriceContainer}>
                <Text style={styles.fundPrice}>{fund.price}</Text>
                <View
                  style={[
                    styles.changeContainer,
                    fund.change >= 0 ? styles.positiveChangeBg : styles.negativeChangeBg,
                  ]}
                >
                  <Text
                    style={[
                      styles.changeText,
                      fund.change >= 0 ? styles.positiveChangeText : styles.negativeChangeText,
                    ]}
                  >
                    {fund.changePercent}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Recent Transactions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Transactions</Text>
        <View style={styles.transactionsContainer}>
          {recentTransactions.map((transaction) => (
            <TouchableOpacity
              key={transaction.id}
              style={styles.transactionCard}
              onPress={() => handleTransactionPress(transaction.id)}
              activeOpacity={0.7}
            >
              <View style={styles.transactionLeft}>
                <View
                  style={[
                    styles.transactionTypeIcon,
                    transaction.type === 'buy' && styles.buyIcon,
                    transaction.type === 'sell' && styles.sellIcon,
                    transaction.type === 'sip' && styles.sipIcon,
                  ]}
                >
                  <Text style={styles.transactionTypeIconText}>
                    {transaction.type === 'buy' ? '↗' : transaction.type === 'sell' ? '↘' : '⟳'}
                  </Text>
                </View>
                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionType}>
                    {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                  </Text>
                  <Text style={styles.transactionFund}>{transaction.fundName}</Text>
                  <Text style={styles.transactionDate}>{transaction.date}</Text>
                </View>
              </View>
              <View style={styles.transactionRight}>
                <Text style={styles.transactionAmount}>{transaction.amount}</Text>
                <Text style={styles.transactionUnits}>{transaction.units} units</Text>
                <View
                  style={[
                    styles.statusBadge,
                    transaction.status === 'completed'
                      ? styles.completedBadge
                      : styles.pendingBadge,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      transaction.status === 'completed'
                        ? styles.completedText
                        : styles.pendingText,
                    ]}
                  >
                    {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Market Insights */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Market Insights</Text>
        <View style={styles.insightsContainer}>
          {marketInsights.map((insight) => (
            <TouchableOpacity
              key={insight.id}
              style={styles.insightCard}
              onPress={() => handleInsightPress(insight.id)}
              activeOpacity={0.7}
            >
              <View style={styles.insightHeader}>
                <Text style={styles.insightCategory}>{insight.category}</Text>
                <Text style={styles.insightTimestamp}>{insight.timestamp}</Text>
              </View>
              <Text style={styles.insightTitle}>{insight.title}</Text>
              <Text style={styles.insightAction}>Read More →</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Disclaimer */}
      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>
          Mutual fund investments are subject to market risks. Please read all scheme related
          documents carefully before investing. Past performance is not indicative of future
          returns.
        </Text>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  // Header
  header: {
    marginBottom: spacing.xl,
    paddingBottom: spacing.lg,
    borderBottomWidth: 2,
    borderBottomColor: colors.brandBlue,
  },
  title: {
    fontFamily: typography.heading.fontFamily,
    fontSize: typography.heading.h1.fontSize,
    lineHeight: typography.heading.h1.lineHeight,
    fontWeight: typography.heading.h1.fontWeight,
    color: colors.navy,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: typography.body.small.fontSize,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  // Quick Actions Section
  quickActionsSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.sectionGap,
    paddingVertical: spacing.lg,
    backgroundColor: colors.brandBlue,
    borderRadius: 8,
  },
  actionButton: {
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.paleBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  iconText: {
    fontSize: 24,
    color: colors.actionBlue,
    fontWeight: '700',
  },
  actionLabel: {
    fontSize: typography.body.regular.fontSize,
    fontWeight: '600',
    color: colors.white,
  },

  // Section Styles
  section: {
    marginBottom: spacing.sectionGap,
  },
  sectionTitle: {
    fontFamily: typography.heading.fontFamily,
    fontSize: typography.heading.h3.fontSize,
    lineHeight: typography.heading.h3.lineHeight,
    fontWeight: typography.heading.h3.fontWeight,
    color: colors.navy,
    marginBottom: spacing.md,
  },

  // Popular Funds
  fundsContainer: {
    gap: spacing.md,
  },
  fundCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: colors.brandBlue,
  },
  fundHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  fundInfo: {
    flex: 1,
  },
  fundName: {
    fontSize: typography.body.regular.fontSize,
    fontWeight: '600',
    color: colors.navy,
    marginBottom: 2,
  },
  fundSymbol: {
    fontSize: typography.body.small.fontSize,
    color: colors.textSecondary,
  },
  fundPriceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fundPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.navy,
  },
  changeContainer: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 4,
  },
  positiveChangeBg: {
    backgroundColor: colors.successBg,
  },
  negativeChangeBg: {
    backgroundColor: colors.errorBg,
  },
  changeText: {
    fontSize: typography.body.small.fontSize,
    fontWeight: '600',
  },
  positiveChangeText: {
    color: colors.success,
  },
  negativeChangeText: {
    color: colors.error,
  },

  // Recent Transactions
  transactionsContainer: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    overflow: 'hidden',
  },
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionTypeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  buyIcon: {
    backgroundColor: colors.successBg,
  },
  sellIcon: {
    backgroundColor: colors.errorBg,
  },
  sipIcon: {
    backgroundColor: colors.infoBg,
  },
  transactionTypeIconText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.navy,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionType: {
    fontSize: typography.body.small.fontSize,
    fontWeight: '600',
    color: colors.brandBlue,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  transactionFund: {
    fontSize: typography.body.regular.fontSize,
    fontWeight: '600',
    color: colors.navy,
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: typography.body.small.fontSize,
    color: colors.textSecondary,
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: typography.body.regular.fontSize,
    fontWeight: '700',
    color: colors.navy,
    marginBottom: 2,
  },
  transactionUnits: {
    fontSize: typography.body.small.fontSize,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 4,
  },
  completedBadge: {
    backgroundColor: colors.successBg,
  },
  pendingBadge: {
    backgroundColor: colors.warningBg,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  completedText: {
    color: colors.success,
  },
  pendingText: {
    color: colors.warning,
  },

  // Market Insights
  insightsContainer: {
    gap: spacing.md,
  },
  insightCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: colors.actionBlue,
  },
  insightHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  insightCategory: {
    fontSize: typography.body.small.fontSize,
    fontWeight: '600',
    color: colors.brandBlue,
    textTransform: 'uppercase',
  },
  insightTimestamp: {
    fontSize: typography.body.small.fontSize,
    color: colors.textTertiary,
  },
  insightTitle: {
    fontSize: typography.body.regular.fontSize,
    fontWeight: '600',
    color: colors.navy,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  insightAction: {
    fontSize: typography.body.small.fontSize,
    color: colors.brandBlue,
    fontWeight: '600',
  },

  // Disclaimer
  disclaimer: {
    backgroundColor: colors.paleBlue,
    padding: spacing.lg,
    borderLeftWidth: 3,
    borderLeftColor: colors.brandBlue,
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
    borderRadius: 4,
  },
  disclaimerText: {
    fontSize: typography.body.small.fontSize,
    color: colors.textSecondary,
    lineHeight: 18,
  },
});
