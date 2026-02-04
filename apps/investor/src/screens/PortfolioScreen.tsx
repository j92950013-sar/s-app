import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions, Platform, TouchableOpacity, StatusBar } from 'react-native';
import { colors, typography, spacing } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    Eye,
    MoreHorizontal,
    Search,
    TrendingUp,
    ArrowDownCircle,
    BarChart3,
    FileText,
    ChevronRight,
    ShieldCheck,
    Bell
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

// Data
const INVESTMENT_DATA = {
    investorName: 'Mr. Sharma',
    currentValue: 12450500,
    dailyReturn: { percent: 0.45, absolute: 56025 },
    performance: [
        { period: '1M', fund: 2.4, benchmark: 1.1, alpha: 1.3 },
        { period: 'YTD', fund: 14.2, benchmark: 9.8, alpha: 4.4 },
        { period: 'All', fund: 42.5, benchmark: 28.0, alpha: 14.5 },
    ]
};

const formatCurrency = (amount: number) =>
    '₹' + amount.toLocaleString('en-IN', { maximumFractionDigits: 0 });

// Reusable Components
const SectionHeader = ({ title, action }: { title: string, action?: string }) => (
    <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {action && (
            <TouchableOpacity hitSlop={10}>
                <Text style={styles.sectionAction}>{action}</Text>
            </TouchableOpacity>
        )}
    </View>
);

const QuickAction = ({ icon: Icon, label }: { icon: any, label: string }) => (
    <TouchableOpacity style={styles.quickActionItem} activeOpacity={0.7}>
        <View style={styles.quickActionIcon}>
            <Icon size={22} color={colors.brandBlue} strokeWidth={1.8} />
        </View>
        <Text style={styles.quickActionLabel}>{label}</Text>
    </TouchableOpacity>
);

const StatRow = ({ label, value, isPositive }: { label: string, value: string, isPositive?: boolean }) => (
    <View style={styles.statRow}>
        <Text style={styles.statLabel}>{label}</Text>
        <Text style={[
            styles.statValue,
            isPositive !== undefined && { color: isPositive ? colors.success : colors.error }
        ]}>
            {value}
        </Text>
    </View>
);

export const PortfolioScreen = () => {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.offWhite} />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* 1. Premium Header */}
                <View style={styles.header}>
                    <View style={styles.userInfo}>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>MS</Text>
                        </View>
                        <View>
                            <Text style={styles.greeting}>Good Morning,</Text>
                            <Text style={styles.userName}>{INVESTMENT_DATA.investorName}</Text>
                        </View>
                    </View>
                    <View style={styles.headerActions}>
                        <TouchableOpacity style={styles.iconButton}>
                            <Search size={22} color={colors.textPrimary} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.iconButton}>
                            <Bell size={22} color={colors.textPrimary} />
                            <View style={styles.notificationDot} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* 2. Hero Portfolio Card */}
                <View style={styles.mainCard}>
                    {/* Background Pattern Effect (Simulated with layout) */}
                    <View style={styles.cardTopRow}>
                        <View style={styles.badgeContainer}>
                            <ShieldCheck size={14} color="rgba(255,255,255,0.9)" />
                            <Text style={styles.badgeText}>CITADEL ELITE</Text>
                        </View>
                        <MoreHorizontal size={24} color="rgba(255,255,255,0.6)" />
                    </View>

                    <View style={styles.balanceSection}>
                        <Text style={styles.balanceLabel}>Total Portfolio Value</Text>
                        <Text style={styles.balanceMain}>{formatCurrency(INVESTMENT_DATA.currentValue)}</Text>
                        <View style={styles.growthBadge}>
                            <TrendingUp size={14} color={colors.successBg} style={{ marginRight: 4 }} />
                            <Text style={styles.growthText}>
                                +{INVESTMENT_DATA.dailyReturn.percent}% Today ({formatCurrency(INVESTMENT_DATA.dailyReturn.absolute)})
                            </Text>
                        </View>
                    </View>

                    <View style={styles.cardFooter}>
                        <View style={styles.cardStat}>
                            <Text style={styles.cardStatLabel}>Strategy</Text>
                            <Text style={styles.cardStatValue}>L/S Equity</Text>
                        </View>
                        <View style={styles.cardDivider} />
                        <View style={styles.cardStat}>
                            <Text style={styles.cardStatLabel}>Next Liquidity</Text>
                            <Text style={styles.cardStatValue}>15 Mar</Text>
                        </View>
                    </View>
                </View>

                {/* 3. Quick Actions Grid */}
                <View style={styles.section}>
                    <View style={styles.actionGrid}>
                        <QuickAction icon={TrendingUp} label="Top Up" />
                        <QuickAction icon={ArrowDownCircle} label="Redeem" />
                        <QuickAction icon={BarChart3} label="Analytics" />
                        <QuickAction icon={FileText} label="Statements" />
                    </View>
                </View>

                {/* 4. Performance Alpha (Clean Table) */}
                <View style={styles.section}>
                    <SectionHeader title="Alpha Generation" action="Detailed Report" />
                    <View style={styles.cardContainer}>
                        {/* Table Header */}
                        <View style={[styles.tableRow, styles.tableHeader]}>
                            <Text style={[styles.colLeft, styles.thText]}>Period</Text>
                            <Text style={[styles.colRight, styles.thText]}>Fund</Text>
                            <Text style={[styles.colRight, styles.thText]}>Nifty 50</Text>
                            <Text style={[styles.colRight, styles.thText, { color: colors.success }]}>Alpha</Text>
                        </View>
                        {/* Rows */}
                        {INVESTMENT_DATA.performance.map((item, index) => (
                            <View key={index} style={[styles.tableRow, index === 2 && { borderBottomWidth: 0 }]}>
                                <Text style={[styles.colLeft, styles.tdTextBold]}>{item.period}</Text>
                                <Text style={[styles.colRight, styles.tdText]}>+{item.fund}%</Text>
                                <Text style={[styles.colRight, styles.tdTextMuted]}>+{item.benchmark}%</Text>
                                <View style={styles.alphaBadge}>
                                    <Text style={styles.alphaText}>+{item.alpha}%</Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </View>

                {/* 5. Strategy Allocation (Visual Bar) */}
                <View style={styles.section}>
                    <SectionHeader title="Strategy Allocation" />
                    <View style={styles.cardContainer}>
                        <View style={styles.allocationBarContainer}>
                            <View style={[styles.barSegment, { flex: 65, backgroundColor: colors.brandBlue }]} />
                            <View style={[styles.barSegment, { flex: 25, backgroundColor: colors.warning }]} />
                            <View style={[styles.barSegment, { flex: 10, backgroundColor: colors.borderDark }]} />
                        </View>
                        <View style={styles.allocationLegend}>
                            <View style={styles.legendItem}>
                                <View style={[styles.dot, { backgroundColor: colors.brandBlue }]} />
                                <Text style={styles.legendLabel}>Long Equity (65%)</Text>
                            </View>
                            <View style={styles.legendItem}>
                                <View style={[styles.dot, { backgroundColor: colors.warning }]} />
                                <Text style={styles.legendLabel}>Short Futures (25%)</Text>
                            </View>
                            <View style={styles.legendItem}>
                                <View style={[styles.dot, { backgroundColor: colors.borderDark }]} />
                                <Text style={styles.legendLabel}>Cash (10%)</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* 6. Market Insights (Briefing Style) */}
                <View style={[styles.section, { marginBottom: 32 }]}>
                    <SectionHeader title="Fund Manager Insights" />
                    <View style={[styles.cardContainer, { padding: 20 }]}>
                        <Text style={styles.insightText}>
                            "We remain overweight on private banks. The Alpha Fund has strategically trimmed exposure to IT services due to global headwinds, reallocating capital to domestic infrastructure themes."
                        </Text>
                        <View style={styles.insightFooter}>
                            <Text style={styles.insightAuthor}>— Rahul Malhotra, CIO</Text>
                            <Text style={styles.insightDate}>04 Feb 2026</Text>
                        </View>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.offWhite,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    // Header
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.lg,
        backgroundColor: colors.offWhite,
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 44, height: 44, borderRadius: 22,
        backgroundColor: colors.brandBlue,
        alignItems: 'center', justifyContent: 'center',
        marginRight: 12,
        shadowColor: colors.brandBlue, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4,
    },
    avatarText: {
        color: colors.white, fontWeight: '700', fontSize: 16,
    },
    greeting: {
        fontSize: 12, color: colors.textSecondary, fontFamily: typography.body.fontFamily,
    },
    userName: {
        fontSize: 18, color: colors.textPrimary, fontWeight: '700', fontFamily: typography.heading.fontFamily,
    },
    headerActions: {
        flexDirection: 'row', gap: 12,
    },
    iconButton: {
        width: 40, height: 40, borderRadius: 20,
        backgroundColor: colors.white,
        alignItems: 'center', justifyContent: 'center',
        borderWidth: 1, borderColor: colors.border,
    },
    notificationDot: {
        position: 'absolute', top: 10, right: 10, width: 8, height: 8, borderRadius: 4, backgroundColor: colors.error, borderWidth: 1, borderColor: colors.white,
    },

    // Main Card
    mainCard: {
        backgroundColor: colors.brandBlue,
        marginHorizontal: spacing.lg,
        borderRadius: 20,
        padding: 24,
        marginBottom: 24,
        shadowColor: colors.brandBlue,
        shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.25, shadowRadius: 16, elevation: 12,
        overflow: 'hidden',
    },
    cardTopRow: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24,
    },
    badgeContainer: {
        flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.15)',
        paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20,
    },
    badgeText: {
        color: 'white', fontSize: 10, fontWeight: '700', marginLeft: 6, letterSpacing: 0.5,
    },
    balanceSection: { marginBottom: 28 },
    balanceLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 14, fontWeight: '500', marginBottom: 8 },
    balanceMain: { fontSize: 36, fontWeight: '700', color: 'white', letterSpacing: -0.5, fontFamily: typography.heading.fontFamily },
    growthBadge: {
        flexDirection: 'row', alignItems: 'center', marginTop: 8,
        backgroundColor: 'rgba(255,255,255,0.1)', alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6
    },
    growthText: { color: colors.successBg, fontSize: 12, fontWeight: '600' },
    cardFooter: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.1)', marginHorizontal: -24, marginBottom: -24, paddingVertical: 16, paddingHorizontal: 24 },
    cardStat: { flex: 1 },
    cardStatLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 11, marginBottom: 2, textTransform: 'uppercase' },
    cardStatValue: { color: 'white', fontSize: 14, fontWeight: '600' },
    cardDivider: { width: 1, height: 24, backgroundColor: 'rgba(255,255,255,0.2)' },

    // Quick Actions
    actionGrid: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: spacing.lg, marginBottom: 8 },
    quickActionItem: { alignItems: 'center', width: width / 4.8 },
    quickActionIcon: {
        width: 56, height: 56, borderRadius: 18,
        backgroundColor: colors.paleBlue,
        alignItems: 'center', justifyContent: 'center', marginBottom: 8,
        borderWidth: 1, borderColor: 'rgba(29, 98, 181, 0.1)',
    },
    quickActionLabel: { fontSize: 11, color: colors.textPrimary, fontWeight: '600', textAlign: 'center' },

    // Sections
    section: { marginBottom: 24 },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.lg, marginBottom: 12 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
    sectionAction: { fontSize: 13, color: colors.brandBlue, fontWeight: '600' },

    // Card Container
    cardContainer: {
        backgroundColor: colors.white, marginHorizontal: spacing.lg, borderRadius: 16,
        borderWidth: 1, borderColor: colors.border,
        overflow: 'hidden',
        // Subtle shadow
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.03, shadowRadius: 8, elevation: 2,
    },

    // Table Styles (Professional)
    tableRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: colors.divider },
    tableHeader: { backgroundColor: colors.paleBlue, borderBottomWidth: 0, paddingVertical: 12 },
    thText: { fontSize: 11, fontWeight: '700', color: colors.textSecondary, textTransform: 'uppercase', letterSpacing: 0.5 },
    tdText: { fontSize: 14, fontWeight: '600', color: colors.textPrimary },
    tdTextBold: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
    tdTextMuted: { fontSize: 14, fontWeight: '500', color: colors.textSecondary },
    colLeft: { flex: 1.5, textAlign: 'left' },
    colRight: { flex: 1, textAlign: 'right' },
    alphaBadge: {
        flex: 1, alignItems: 'flex-end', justifyContent: 'center'
    },
    alphaText: {
        backgroundColor: colors.successBg, color: colors.success, fontSize: 12, fontWeight: '700', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, overflow: 'hidden'
    },

    // Allocation
    allocationBarContainer: { flexDirection: 'row', height: 12, gap: 2, margin: 20, marginBottom: 16, borderRadius: 6, overflow: 'hidden' },
    barSegment: { height: '100%' },
    allocationLegend: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, paddingHorizontal: 20, paddingBottom: 20 },
    legendItem: { flexDirection: 'row', alignItems: 'center' },
    dot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
    legendLabel: { fontSize: 12, color: colors.textSecondary, fontWeight: '500' },

    // Insights
    insightText: { fontSize: 15, lineHeight: 24, color: colors.textPrimary, fontStyle: 'italic', marginBottom: 16 },
    insightFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    insightAuthor: { fontSize: 12, fontWeight: '700', color: colors.brandBlue },
    insightDate: { fontSize: 12, color: colors.textTertiary },

    // Helpers
    statRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
    statLabel: { fontSize: 13, color: colors.textSecondary },
    statValue: { fontSize: 13, fontWeight: '600', color: colors.textPrimary },
});
