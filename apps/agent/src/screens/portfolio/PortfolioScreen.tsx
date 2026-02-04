import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { colors, typography, spacing } from '../../theme';

// Types
interface Holding {
  id: string;
  name: string;
  ticker: string;
  units: number;
  currentValue: number;
  investedValue: number;
  profitLoss: number;
  profitLossPercentage: number;
}

interface AllocationItem {
  name: string;
  percentage: number;
  color: string;
}

interface PerformanceMetric {
  label: string;
  value: string;
  change: number;
  changeLabel: string;
}

interface PortfolioData {
  totalInvestment: number;
  totalCurrentValue: number;
  totalProfitLoss: number;
  totalProfitLossPercentage: number;
  holdings: Holding[];
  assetAllocation: AllocationItem[];
  performanceMetrics: PerformanceMetric[];
}

// Mock data - in production, this would come from an API or state management
const mockPortfolioData: PortfolioData = {
  totalInvestment: 8500000,
  totalCurrentValue: 9750000,
  totalProfitLoss: 1250000,
  totalProfitLossPercentage: 14.71,
  holdings: [
    {
      id: '1',
      name: 'HDFC Bank Ltd',
      ticker: 'HDFCBANK',
      units: 500,
      currentValue: 850000,
      investedValue: 750000,
      profitLoss: 100000,
      profitLossPercentage: 13.33,
    },
    {
      id: '2',
      name: 'Reliance Industries',
      ticker: 'RELIANCE',
      units: 350,
      currentValue: 945000,
      investedValue: 875000,
      profitLoss: 70000,
      profitLossPercentage: 8.0,
    },
    {
      id: '3',
      name: 'Infosys Ltd',
      ticker: 'INFY',
      units: 800,
      currentValue: 1200000,
      investedValue: 1150000,
      profitLoss: 50000,
      profitLossPercentage: 4.35,
    },
    {
      id: '4',
      name: 'Tata Consultancy Services',
      ticker: 'TCS',
      units: 250,
      currentValue: 925000,
      investedValue: 900000,
      profitLoss: 25000,
      profitLossPercentage: 2.78,
    },
    {
      id: '5',
      name: 'ICICI Bank Ltd',
      ticker: 'ICICIBANK',
      units: 450,
      currentValue: 495000,
      investedValue: 525000,
      profitLoss: -30000,
      profitLossPercentage: -5.71,
    },
  ],
  assetAllocation: [
    { name: 'Equity', percentage: 65, color: colors.brandBlue },
    { name: 'Debt', percentage: 25, color: colors.actionBlue },
    { name: 'Gold', percentage: 7, color: colors.warning },
    { name: 'Cash', percentage: 3, color: colors.success },
  ],
  performanceMetrics: [
    {
      label: 'Today\'s Gain/Loss',
      value: '₹45,200',
      change: 0.46,
      changeLabel: '+0.46%',
    },
    {
      label: '1 Month Return',
      value: '₹156,800',
      change: 1.62,
      changeLabel: '+1.62%',
    },
    {
      label: '1 Year Return',
      value: '₹1,250,000',
      change: 14.71,
      changeLabel: '+14.71%',
    },
  ],
};

// Helper functions
const formatCurrency = (amount: number): string => {
  if (Math.abs(amount) >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  } else if (Math.abs(amount) >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  } else {
    return `₹${amount.toLocaleString('en-IN')}`;
  }
};

const formatProfitLoss = (amount: number): string => {
  const prefix = amount >= 0 ? '+' : '';
  return prefix + formatCurrency(amount);
};

// Components
const TotalInvestmentCard: React.FC<{ data: PortfolioData }> = ({ data }) => {
  return (
    <View style={styles.totalCard}>
      <View style={styles.totalCardContent}>
        <Text style={styles.totalCardLabel}>Total Investment Value</Text>
        <Text style={styles.totalCardValue}>{formatCurrency(data.totalCurrentValue)}</Text>
        <View style={styles.profitLossContainer}>
          <Text style={[
            styles.profitLossText,
            data.totalProfitLoss >= 0 ? styles.profitText : styles.lossText
          ]}>
            {formatProfitLoss(data.totalProfitLoss)}
          </Text>
          <Text style={[
            styles.profitLossPercentage,
            data.totalProfitLoss >= 0 ? styles.profitText : styles.lossText
          ]}>
            ({data.totalProfitLossPercentage >= 0 ? '+' : ''}{data.totalProfitLossPercentage.toFixed(2)}%)
          </Text>
        </View>
        <Text style={styles.investedAmountLabel}>
          Invested: {formatCurrency(data.totalInvestment)}
        </Text>
      </View>
    </View>
  );
};

const HoldingItem: React.FC<{ holding: Holding }> = ({ holding }) => {
  const isProfit = holding.profitLoss >= 0;

  return (
    <View style={styles.holdingItem}>
      <View style={styles.holdingHeader}>
        <View style={styles.holdingIconContainer}>
          <Text style={styles.holdingIcon}>{holding.ticker.charAt(0)}</Text>
        </View>
        <View style={styles.holdingInfo}>
          <Text style={styles.holdingName}>{holding.name}</Text>
          <Text style={styles.holdingTicker}>{holding.ticker} • {holding.units} units</Text>
        </View>
      </View>
      <View style={styles.holdingDetails}>
        <View style={styles.holdingValueRow}>
          <Text style={styles.holdingLabel}>Current Value</Text>
          <Text style={styles.holdingValue}>{formatCurrency(holding.currentValue)}</Text>
        </View>
        <View style={styles.holdingValueRow}>
          <Text style={styles.holdingLabel}>Profit/Loss</Text>
          <View style={styles.profitLossRow}>
            <Text style={[
              styles.holdingProfitLoss,
              isProfit ? styles.profitText : styles.lossText
            ]}>
              {formatProfitLoss(holding.profitLoss)}
            </Text>
            <Text style={[
              styles.holdingProfitLossPercent,
              isProfit ? styles.profitText : styles.lossText
            ]}>
              ({isProfit ? '+' : ''}{holding.profitLossPercentage.toFixed(2)}%)
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const HoldingsList: React.FC<{ holdings: Holding[] }> = ({ holdings }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Holdings</Text>
      <View style={styles.cardContent}>
        {holdings.map((holding, index) => (
          <React.Fragment key={holding.id}>
            <HoldingItem holding={holding} />
            {index < holdings.length - 1 && <View style={styles.divider} />}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
};

const AllocationBar: React.FC<{ items: AllocationItem[] }> = ({ items }) => {
  return (
    <View style={styles.allocationBarContainer}>
      {items.map((item, index) => (
        <View
          key={index}
          style={[
            styles.allocationBarSegment,
            {
              width: `${item.percentage}%`,
              backgroundColor: item.color,
              borderTopLeftRadius: index === 0 ? 6 : 0,
              borderBottomLeftRadius: index === 0 ? 6 : 0,
              borderTopRightRadius: index === items.length - 1 ? 6 : 0,
              borderBottomRightRadius: index === items.length - 1 ? 6 : 0,
            }
          ]}
        />
      ))}
    </View>
  );
};

const AssetAllocationSection: React.FC<{ items: AllocationItem[] }> = ({ items }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Asset Allocation</Text>
      <View style={styles.cardContent}>
        <AllocationBar items={items} />
        <View style={styles.allocationLegend}>
          {items.map((item, index) => (
            <View key={index} style={styles.legendItem}>
              <View style={[styles.legendColor, { backgroundColor: item.color }]} />
              <Text style={styles.legendLabel}>{item.name}</Text>
              <Text style={styles.legendValue}>{item.percentage}%</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const PerformanceCard: React.FC<{ metric: PerformanceMetric }> = ({ metric }) => {
  const isPositive = metric.change >= 0;

  return (
    <View style={styles.performanceCard}>
      <Text style={styles.performanceLabel}>{metric.label}</Text>
      <Text style={styles.performanceValue}>{metric.value}</Text>
      <Text style={[
        styles.performanceChange,
        isPositive ? styles.profitText : styles.lossText
      ]}>
        {metric.changeLabel}
      </Text>
    </View>
  );
};

const PerformanceSummary: React.FC<{ metrics: PerformanceMetric[] }> = ({ metrics }) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Performance Summary</Text>
      <View style={styles.performanceGrid}>
        {metrics.map((metric, index) => (
          <PerformanceCard key={index} metric={metric} />
        ))}
      </View>
    </View>
  );
};

export const PortfolioScreen: React.FC = () => {
  const data = mockPortfolioData;

  return (
    <ScreenWrapper scroll>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Portfolio</Text>
      </View>

      {/* Total Investment Card */}
      <TotalInvestmentCard data={data} />

      {/* Performance Summary Cards */}
      <PerformanceSummary metrics={data.performanceMetrics} />

      {/* Holdings List */}
      <HoldingsList holdings={data.holdings} />

      {/* Asset Allocation */}
      <AssetAllocationSection items={data.assetAllocation} />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.lg,
  },
  headerTitle: {
    fontFamily: typography.heading.fontFamily,
    fontSize: typography.heading.h1.fontSize,
    lineHeight: typography.heading.h1.lineHeight,
    fontWeight: typography.heading.h1.fontWeight,
    color: colors.actionBlue,
  },

  // Total Investment Card
  totalCard: {
    backgroundColor: colors.brandBlue,
    borderRadius: 12,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    shadowColor: colors.actionBlue,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  totalCardContent: {
    alignItems: 'center',
  },
  totalCardLabel: {
    fontSize: typography.body.regular.fontSize,
    color: colors.white,
    opacity: 0.9,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  totalCardValue: {
    fontFamily: typography.heading.fontFamily,
    fontSize: 36,
    lineHeight: 44,
    fontWeight: '700',
    color: colors.white,
    marginBottom: spacing.sm,
  },
  profitLossContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  profitLossText: {
    fontSize: typography.body.large.fontSize,
    fontWeight: '600',
    marginRight: spacing.xs,
  },
  profitLossPercentage: {
    fontSize: typography.body.regular.fontSize,
    fontWeight: '600',
  },
  profitText: {
    color: colors.success,
  },
  lossText: {
    color: colors.error,
  },
  investedAmountLabel: {
    fontSize: typography.body.small.fontSize,
    color: colors.white,
    opacity: 0.8,
  },

  // Performance Summary
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontFamily: typography.heading.fontFamily,
    fontSize: typography.heading.h3.fontSize,
    lineHeight: typography.heading.h3.lineHeight,
    fontWeight: typography.heading.h3.fontWeight,
    color: colors.actionBlue,
    marginBottom: spacing.md,
  },
  performanceGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  performanceCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  performanceLabel: {
    fontSize: typography.body.small.fontSize,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  performanceValue: {
    fontSize: typography.body.large.fontSize,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  performanceChange: {
    fontSize: typography.body.small.fontSize,
    fontWeight: '600',
  },

  // Card Styles
  card: {
    backgroundColor: colors.white,
    borderRadius: 8,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  cardTitle: {
    fontFamily: typography.heading.fontFamily,
    fontSize: typography.heading.h3.fontSize,
    lineHeight: typography.heading.h3.lineHeight,
    fontWeight: typography.heading.h3.fontWeight,
    color: colors.actionBlue,
    padding: spacing.lg,
    paddingBottom: spacing.md,
  },
  cardContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },

  // Holdings
  holdingItem: {
    paddingVertical: spacing.md,
  },
  holdingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  holdingIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.paleBlue,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  holdingIcon: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.brandBlue,
  },
  holdingInfo: {
    flex: 1,
  },
  holdingName: {
    fontSize: typography.body.regular.fontSize,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  holdingTicker: {
    fontSize: typography.body.small.fontSize,
    color: colors.textSecondary,
  },
  holdingDetails: {
    paddingLeft: 60,
  },
  holdingValueRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  holdingLabel: {
    fontSize: typography.body.small.fontSize,
    color: colors.textSecondary,
  },
  holdingValue: {
    fontSize: typography.body.regular.fontSize,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  profitLossRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  holdingProfitLoss: {
    fontSize: typography.body.regular.fontSize,
    fontWeight: '600',
    marginRight: spacing.xs,
  },
  holdingProfitLossPercent: {
    fontSize: typography.body.small.fontSize,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },

  // Asset Allocation
  allocationBarContainer: {
    flexDirection: 'row',
    height: 40,
    marginBottom: spacing.lg,
    borderRadius: 6,
    overflow: 'hidden',
  },
  allocationBarSegment: {
    height: '100%',
  },
  allocationLegend: {
    gap: spacing.sm,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 4,
    marginRight: spacing.sm,
  },
  legendLabel: {
    flex: 1,
    fontSize: typography.body.regular.fontSize,
    color: colors.textPrimary,
  },
  legendValue: {
    fontSize: typography.body.regular.fontSize,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});
