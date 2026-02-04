import React, { useState } from 'react';
import { View, Text, StyleSheet, SectionList, TouchableOpacity } from 'react-native';
import { colors, typography, spacing } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    ArrowDownLeft,
    ArrowUpRight,
    FileText,
    Filter
} from 'lucide-react-native';

const ACTIVITY_DATA = [
    {
        title: 'February 2026',
        data: [
            { id: '1', type: 'in', title: 'Capital Subscription', amount: '+$50,000.00', date: '02 Feb', status: 'Completed' },
            { id: '2', type: 'doc', title: 'Monthly Statement Generated', amount: '', date: '01 Feb', status: 'View' },
        ]
    },
    {
        title: 'January 2026',
        data: [
            { id: '3', type: 'out', title: 'Management Fee Deduction', amount: '-$1,250.00', date: '31 Jan', status: 'Debit' },
            { id: '4', type: 'in', title: 'Dividend Reinvestment', amount: '+$3,400.25', date: '15 Jan', status: 'Completed' },
            { id: '5', type: 'doc', title: 'Q4 2025 Performance Report', amount: '', date: '10 Jan', status: 'View' },
        ]
    }
];

export const ActivityScreen = () => {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Ledger</Text>
                <TouchableOpacity style={styles.filterBtn}>
                    <Filter size={20} color={colors.textSecondary} />
                </TouchableOpacity>
            </View>

            <SectionList
                sections={ACTIVITY_DATA}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderSectionHeader={({ section: { title } }) => (
                    <Text style={styles.sectionHeader}>{title}</Text>
                )}
                renderItem={({ item }) => {
                    let Icon = FileText;
                    let iconColor: string = colors.textSecondary;
                    let bg: string = colors.offWhite;

                    if (item.type === 'in') {
                        Icon = ArrowDownLeft;
                        iconColor = colors.success;
                        bg = colors.successBg;
                    } else if (item.type === 'out') {
                        Icon = ArrowUpRight;
                        iconColor = colors.textPrimary;
                        bg = colors.paleBlue; // Using paleBlue instead of errorBg for neutrality
                    }

                    return (
                        <View style={styles.itemRow}>
                            <View style={[styles.iconBox, { backgroundColor: bg }]}>
                                <Icon size={20} color={iconColor} />
                            </View>
                            <View style={styles.itemContent}>
                                <Text style={styles.itemTitle}>{item.title}</Text>
                                <Text style={styles.itemDate}>{item.date} · {item.status}</Text>
                            </View>
                            {item.amount ? (
                                <Text style={[styles.itemAmount, { color: item.type === 'in' ? colors.success : colors.textPrimary }]}>
                                    {item.amount}
                                </Text>
                            ) : (
                                <View style={styles.actionBtn}>
                                    <Text style={styles.actionBtnText}>PDF</Text>
                                </View>
                            )}
                        </View>
                    );
                }}
                stickySectionHeadersEnabled={false}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: spacing.screenPadding,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerTitle: {
        ...typography.heading.h2,
        color: colors.textPrimary,
    },
    filterBtn: {
        padding: 8,
    },
    listContent: {
        padding: spacing.screenPadding,
    },
    sectionHeader: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.textSecondary,
        textTransform: 'uppercase',
        marginTop: 24,
        marginBottom: 12,
        letterSpacing: 1,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.divider,
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    itemContent: {
        flex: 1,
    },
    itemTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textPrimary,
        marginBottom: 2,
    },
    itemDate: {
        fontSize: 12,
        color: colors.textSecondary,
    },
    itemAmount: {
        fontSize: 14,
        fontWeight: '700',
    },
    actionBtn: {
        backgroundColor: colors.offWhite,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    actionBtnText: {
        fontSize: 10,
        fontWeight: '700',
        color: colors.textSecondary,
    }
});
