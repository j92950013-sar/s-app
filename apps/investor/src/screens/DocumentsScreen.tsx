import React from 'react';
import { View, Text, SectionList, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, typography, spacing } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FileText, Download } from 'lucide-react-native';

/* Mock Data for Categorized Documents */
const DOCUMENTS = [
    {
        title: 'Investment Documents',
        data: [
            { id: 'd1', title: 'Subscription Agreement', date: '01 Jan 2025', type: 'PDF' },
            { id: 'd2', title: 'Confirmation Letter', date: '05 Jan 2025', type: 'PDF' },
        ],
    },
    {
        title: 'KYC Documents',
        data: [
            { id: 'k1', title: 'PAN Card Copy', date: 'Recorded 01 Jan 2025', type: 'IMG' },
            { id: 'k2', title: 'Aadhaar Card Copy', date: 'Recorded 01 Jan 2025', type: 'IMG' },
            { id: 'k3', title: 'Address Proof', date: 'Recorded 01 Jan 2025', type: 'IMG' },
        ],
    },
    {
        title: 'Tax Documents',
        data: [
            { id: 't1', title: 'Form 64C - FY25', date: 'Pending', type: 'PDF' },
            { id: 't2', title: 'TDS Certificate Q3', date: '15 Jan 2026', type: 'PDF' },
        ],
    },
];

export const DocumentsScreen = () => {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Client Repository</Text>
                <View style={styles.confidentialBadge}>
                    <Text style={styles.confidentialText}>CONFIDENTIAL</Text>
                </View>
            </View>

            <SectionList
                sections={DOCUMENTS}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderSectionHeader={({ section: { title } }) => (
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>{title}</Text>
                    </View>
                )}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.docItem}>
                        <View style={styles.iconBox}>
                            <FileText size={20} color={colors.brandBlue} />
                        </View>
                        <View style={styles.docInfo}>
                            <Text style={styles.docTitle}>{item.title}</Text>
                            <Text style={styles.docDate}>{item.date}</Text>
                        </View>
                        <View style={styles.downloadBtn}>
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
    confidentialBadge: {
        backgroundColor: colors.offWhite,
        paddingHorizontal: 8,
        paddingVertical: 4,
        alignSelf: 'flex-start',
        marginTop: 8,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 4,
    },
    confidentialText: {
        fontSize: 10,
        color: colors.textSecondary,
        textTransform: 'uppercase',
        letterSpacing: 1.5,
        fontWeight: '600',
    },
    listContent: {
        padding: spacing.screenPadding,
    },
    sectionHeader: {
        paddingVertical: 12,
        marginTop: 16,
        marginBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    sectionTitle: {
        ...typography.heading.h4,
        color: colors.textSecondary,
        textTransform: 'uppercase',
        letterSpacing: 1,
        fontSize: 12,
        fontWeight: '700',
    },
    docItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.divider,
    },
    iconBox: {
        width: 40,
        height: 40,
        backgroundColor: colors.paleBlue,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
        borderRadius: 8,
    },
    docInfo: {
        flex: 1,
    },
    docTitle: {
        ...typography.body.regular,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    docDate: {
        ...typography.body.small,
        color: colors.textSecondary,
        marginTop: 2,
    },
    downloadBtn: {
        width: 32,
        height: 32,
        backgroundColor: colors.offWhite,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 16,
    },
});
