import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { colors, typography, spacing } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    Search,
    BarChart3,
    ArrowUpRight,
    Globe,
    Zap
} from 'lucide-react-native';

const STRATEGIES = [
    {
        id: 's1',
        title: 'Global Macro Opportunities',
        roi: '+18.4%',
        min: '$250k',
        risk: 'High',
        tag: 'Macro',
        icon: Globe
    },
    {
        id: 's2',
        title: 'Systematic Equity Market Neutral',
        roi: '+12.1%',
        min: '$500k',
        risk: 'Medium',
        tag: 'Quant',
        icon: Zap
    },
    {
        id: 's3',
        title: 'Fixed Income Arbitrage',
        roi: '+8.5%',
        min: '$125k',
        risk: 'Low',
        tag: 'Credit',
        icon: BarChart3
    }
];

export const DiscoverScreen = () => {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Marketplace</Text>
                <TouchableOpacity style={styles.searchBtn}>
                    <Search size={22} color={colors.textPrimary} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.sectionTitle}>Featured Strategies</Text>

                {STRATEGIES.map((strategy) => (
                    <TouchableOpacity key={strategy.id} style={styles.strategyCard}>
                        <View style={styles.cardHeader}>
                            <View style={styles.iconBox}>
                                <strategy.icon size={24} color={colors.brandBlue} />
                            </View>
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>{strategy.tag}</Text>
                            </View>
                        </View>

                        <Text style={styles.strategyTitle}>{strategy.title}</Text>

                        <View style={styles.statsRow}>
                            <View>
                                <Text style={styles.statLabel}>1 YR Return</Text>
                                <Text style={styles.statValueGreen}>{strategy.roi}</Text>
                            </View>
                            <View>
                                <Text style={styles.statLabel}>Min. Inv</Text>
                                <Text style={styles.statValue}>{strategy.min}</Text>
                            </View>
                            <View>
                                <Text style={styles.statLabel}>Risk Profile</Text>
                                <Text style={styles.statValue}>{strategy.risk}</Text>
                            </View>
                        </View>

                        <View style={styles.cardFooter}>
                            <Text style={styles.learnMore}>View Factsheet</Text>
                            <ArrowUpRight size={16} color={colors.brandHighlight} />
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.offWhite,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: spacing.screenPadding,
        backgroundColor: colors.white,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerTitle: {
        ...typography.heading.h2,
        color: colors.textPrimary,
    },
    searchBtn: {
        padding: 8,
        backgroundColor: colors.offWhite,
        borderRadius: 20,
    },
    content: {
        padding: spacing.screenPadding,
        paddingBottom: 40,
    },
    sectionTitle: {
        ...typography.heading.h4,
        color: colors.textSecondary,
        marginBottom: 16,
        textTransform: 'uppercase',
        fontSize: 12,
        fontWeight: '700',
    },
    strategyCard: {
        backgroundColor: colors.white,
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: 'rgba(0,0,0,0.05)',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 12,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    iconBox: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: colors.paleBlue,
        alignItems: 'center',
        justifyContent: 'center',
    },
    badge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: colors.offWhite,
        borderRadius: 20,
        height: 28,
        justifyContent: 'center',
    },
    badgeText: {
        fontSize: 11,
        fontWeight: '600',
        color: colors.textSecondary,
        textTransform: 'uppercase',
    },
    strategyTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: 20,
        fontFamily: typography.heading.fontFamily,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 8,
        marginBottom: 20,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: colors.divider,
    },
    statLabel: {
        fontSize: 11,
        color: colors.textTertiary,
        marginBottom: 4,
        textTransform: 'uppercase',
    },
    statValue: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    statValueGreen: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.success,
    },
    cardFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    learnMore: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.brandHighlight,
    }
});
