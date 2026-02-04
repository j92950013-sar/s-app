import React from 'react';
import { View, Text, SectionList, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { colors, typography, spacing } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FileText, Download } from 'lucide-react-native';

const STATEMENTS = [
    {
        title: '2026',
        data: [
            { id: 's1', month: 'February', title: 'Start of Month Statement', date: '01 Feb 2026' },
            { id: 's2', month: 'January', title: 'Monthly Account Statement', date: '31 Jan 2026' },
        ],
    },
    {
        title: '2025',
        data: [
            { id: 's3', month: 'Q4', title: 'Quarterly Performance Report', date: '31 Dec 2025' },
            { id: 's4', month: 'December', title: 'Monthly Account Statement', date: '31 Dec 2025' },
            { id: 's5', month: 'November', title: 'Monthly Account Statement', date: '30 Nov 2025' },
            { id: 's6', month: 'October', title: 'Monthly Account Statement', date: '31 Oct 2025' },
        ],
    },
];

export const StatementsScreen = () => {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Capital Account Statements</Text>
            </View>

            <SectionList
                sections={STATEMENTS}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderSectionHeader={({ section: { title } }) => (
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>{title}</Text>
                    </View>
                )}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.itemContainer}>
                        <View style={styles.pdfIcon}>
                            <Text style={styles.pdfText}>PDF</Text>
                        </View>
                        <View style={styles.itemInfo}>
                            <Text style={styles.itemTitle}>{item.title}</Text>
                            <Text style={styles.itemDate}>{item.date}</Text>
                        </View>
                        <View style={styles.downloadAction}>
                            <Download size={16} color={colors.textSecondary} />
                        </View>
                    </TouchableOpacity>
                )}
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
        padding: spacing.screenPadding,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        backgroundColor: colors.white,
    },
    headerTitle: {
        ...typography.heading.h2,
        color: colors.actionBlue,
    },
    listContent: {
        padding: spacing.screenPadding,
    },
    sectionHeader: {
        backgroundColor: colors.offWhite,
        paddingVertical: 8,
        paddingHorizontal: 12,
        marginTop: 16,
        marginBottom: 8,
        borderLeftWidth: 3,
        borderLeftColor: colors.actionBlue,
        borderRadius: 4,
    },
    sectionTitle: {
        ...typography.heading.h4,
        color: colors.actionBlue,
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.divider,
    },
    pdfIcon: {
        width: 36,
        height: 36,
        backgroundColor: colors.errorBg,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 4,
        marginRight: 16,
    },
    pdfText: {
        ...typography.body.caption,
        color: colors.error,
        fontWeight: 'bold',
    },
    itemInfo: {
        flex: 1,
    },
    itemTitle: {
        ...typography.body.regular,
        color: colors.textPrimary,
        fontWeight: '500',
    },
    itemDate: {
        ...typography.body.small,
        color: colors.textSecondary,
        marginTop: 2,
    },
    downloadAction: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.offWhite,
        borderRadius: 16,
    },
});
