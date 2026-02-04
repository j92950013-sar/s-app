import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import type { MainTabsScreenProps } from '../../types/navigation';
import { colors, typography, spacing } from '../../theme';
import { useAuthStore } from '../../stores';
import {
  Search,
  MoreVertical,
  Eye,
  EyeOff,
  FileText,
  ArrowRightLeft,
  UserPlus,
  QrCode,
  Zap,
  CreditCard,
  Clock,
  TrendingUp,
} from 'lucide-react-native';

// Design colors as per specification
const DESIGN_COLORS = {
  background: '#F0F4F8',           // Light greyish-blue background
  cardBlue: '#1A5276',             // Rich blue for main card
  navyDark: '#1A3C5E',             // Dark navy for text and icons
  white: '#FFFFFF',
  textGrey: '#6B7280',
  iconGrey: '#9CA3AF',
  paleBlue: '#ECF5FD',             // Light blue for icon backgrounds
};

// Mock data
const FUND_VALUE = 111136.73;

export const DashboardScreen: React.FC<MainTabsScreenProps<'Dashboard'>> = () => {
  const user = useAuthStore((state) => state.user);
  const [balanceVisible, setBalanceVisible] = useState(true);

  const formatCurrency = (value: number) => {
    if (!balanceVisible) return '•••••••••';
    return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const ActionButton = ({
    icon: Icon,
    label,
    onPress
  }: {
    icon: any;
    label: string;
    onPress?: () => void;
  }) => (
    <TouchableOpacity
      style={styles.actionButton}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.actionIconContainer}>
        <Icon size={24} color={DESIGN_COLORS.navyDark} strokeWidth={1.5} />
      </View>
      <Text style={styles.actionLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Fixed Top Bar */}
      <View style={styles.topBar}>
        {/* Avatar */}
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.firstName?.[0]?.toUpperCase() || 'T'}
          </Text>
        </View>

        {/* Title */}
        <Text style={styles.topBarTitle}>Overview</Text>

        {/* Search Icon */}
        <TouchableOpacity style={styles.searchButton} activeOpacity={0.7}>
          <Search size={24} color={DESIGN_COLORS.navyDark} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Fund Card */}
        <View style={styles.fundCard}>
          {/* Card Header */}
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLeft}>
              <View style={styles.logoSquare} />
              <Text style={styles.fundName}>CITADEL FUNDS</Text>
            </View>
            <TouchableOpacity activeOpacity={0.7}>
              <MoreVertical size={20} color={DESIGN_COLORS.white} />
            </TouchableOpacity>
          </View>

          {/* Account Type Label */}
          <Text style={styles.accountLabel}>Investment Account</Text>

          {/* Balance Row */}
          <View style={styles.balanceRow}>
            <Text style={styles.balanceAmount}>{formatCurrency(FUND_VALUE)}</Text>
            <TouchableOpacity
              onPress={() => setBalanceVisible(!balanceVisible)}
              activeOpacity={0.7}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              {balanceVisible ? (
                <Eye size={24} color={DESIGN_COLORS.white} strokeWidth={2} />
              ) : (
                <EyeOff size={24} color={DESIGN_COLORS.white} strokeWidth={2} />
              )}
            </TouchableOpacity>
          </View>

          {/* Pagination Dots */}
          <View style={styles.paginationDots}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        {/* Quick Actions Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>

          <View style={styles.actionsGrid}>
            <ActionButton icon={FileText} label="Bill Payments" />
            <ActionButton icon={ArrowRightLeft} label="Money Transfer" />
            <ActionButton icon={UserPlus} label="Add Payee" />
            <ActionButton icon={QrCode} label="UPI" />
            <ActionButton icon={Zap} label="Recharge" />
            <ActionButton icon={CreditCard} label="Card Payment" />
          </View>
        </View>

        {/* Quick Access Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Access</Text>

          <View style={styles.quickAccessRow}>
            <ActionButton icon={Clock} label="Analytics" />
            <ActionButton icon={TrendingUp} label="Investments" />
            <ActionButton icon={CreditCard} label="Cards" />
          </View>
        </View>

        {/* Bottom padding for scroll */}
        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DESIGN_COLORS.background,
  },

  // Top Bar (Fixed)
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 20,
    paddingBottom: 16,
    backgroundColor: DESIGN_COLORS.background,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: DESIGN_COLORS.navyDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '600',
    color: DESIGN_COLORS.white,
  },
  topBarTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: DESIGN_COLORS.navyDark,
    letterSpacing: -0.5,
  },
  searchButton: {
    padding: 4,
  },

  // Scrollable Content
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },

  // Fund Card
  fundCard: {
    backgroundColor: DESIGN_COLORS.cardBlue,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoSquare: {
    width: 24,
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    marginRight: 8,
  },
  fundName: {
    fontSize: 14,
    fontWeight: '700',
    color: DESIGN_COLORS.white,
    letterSpacing: 1,
  },
  accountLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 12,
    fontWeight: '400',
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: '700',
    color: DESIGN_COLORS.white,
    letterSpacing: -0.5,
  },
  paginationDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  dotActive: {
    backgroundColor: DESIGN_COLORS.white,
    width: 20,
  },

  // Sections
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: DESIGN_COLORS.navyDark,
    marginBottom: 16,
    letterSpacing: -0.3,
  },

  // Actions Grid (3 columns × 2 rows)
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  // Quick Access (3 buttons in single row)
  quickAccessRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: -6,
  },
  actionButton: {
    width: '30.33%',
    marginHorizontal: '1.5%',
    marginBottom: 12,
    backgroundColor: DESIGN_COLORS.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: DESIGN_COLORS.paleBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: DESIGN_COLORS.navyDark,
    textAlign: 'center',
    lineHeight: 14,
  },
});
