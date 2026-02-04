import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { colors, typography, spacing } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    Phone,
    Mail,
    MessageSquare,
    Calendar,
    ShieldCheck
} from 'lucide-react-native';

export const ConnectScreen = () => {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Advisor</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>

                {/* RM Profile Card */}
                <View style={styles.rmCard}>
                    <View style={styles.rmHeader}>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>RM</Text>
                        </View>
                        <View>
                            <Text style={styles.rmName}>Rahul Malhotra</Text>
                            <Text style={styles.rmRole}>Senior Relationship Manager</Text>
                            <View style={styles.statusBadge}>
                                <View style={styles.statusDot} />
                                <Text style={styles.statusText}>Available Now</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.actionsRow}>
                        <TouchableOpacity style={styles.actionBtn}>
                            <Phone size={20} color={colors.white} />
                            <Text style={styles.actionLabel}>Call</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.actionBtn, styles.secondaryBtn]}>
                            <MessageSquare size={20} color={colors.brandBlue} />
                            <Text style={[styles.actionLabel, { color: colors.brandBlue }]}>Chat</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.actionBtn, styles.secondaryBtn]}>
                            <Mail size={20} color={colors.brandBlue} />
                            <Text style={[styles.actionLabel, { color: colors.brandBlue }]}>Email</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Schedule Section */}
                <Text style={styles.sectionTitle}>Schedule a Meeting</Text>
                <TouchableOpacity style={styles.scheduleCard}>
                    <View style={styles.iconCircle}>
                        <Calendar size={24} color={colors.brandHighlight} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.cardTitle}>Portfolio Review</Text>
                        <Text style={styles.cardDesc}>Book a 30-min slot for Q1 performance review.</Text>
                    </View>
                    <Text style={styles.arrow}>→</Text>
                </TouchableOpacity>

                {/* Support Section */}
                <Text style={styles.sectionTitle}>Concierge Support</Text>
                <View style={styles.supportCard}>
                    <View style={styles.supportRow}>
                        <ShieldCheck size={20} color={colors.textSecondary} />
                        <Text style={styles.supportText}>Citadel Priority Line: +1 800 123 4567</Text>
                    </View>
                    <View style={[styles.supportRow, { borderBottomWidth: 0 }]}>
                        <MessageSquare size={20} color={colors.textSecondary} />
                        <Text style={styles.supportText}>WhatsApp Service (24/7)</Text>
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
    header: {
        padding: spacing.screenPadding,
        backgroundColor: colors.white,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerTitle: {
        ...typography.heading.h2,
        color: colors.textPrimary,
    },
    content: {
        padding: spacing.screenPadding,
    },
    rmCard: {
        backgroundColor: colors.white,
        borderRadius: 20,
        padding: 24,
        marginBottom: 32,
        shadowColor: 'rgba(0,0,0,0.05)',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 1,
        shadowRadius: 16,
        elevation: 4,
    },
    rmHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    avatar: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: colors.brandBlue,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    avatarText: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.white,
    },
    rmName: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: 4,
    },
    rmRole: {
        fontSize: 13,
        color: colors.textSecondary,
        marginBottom: 8,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.successBg,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        alignSelf: 'flex-start',
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: colors.success,
        marginRight: 6,
    },
    statusText: {
        fontSize: 11,
        fontWeight: '600',
        color: colors.success,
    },
    divider: {
        height: 1,
        backgroundColor: colors.divider,
        marginBottom: 24,
    },
    actionsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    actionBtn: {
        flex: 1,
        backgroundColor: colors.brandBlue,
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: 8,
    },
    secondaryBtn: {
        backgroundColor: colors.paleBlue,
    },
    actionLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.white,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '700',
        textTransform: 'uppercase',
        color: colors.textSecondary,
        marginBottom: 12,
        marginLeft: 4,
        letterSpacing: 1,
    },
    scheduleCard: {
        backgroundColor: colors.white,
        borderRadius: 16,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 32,
        borderWidth: 1,
        borderColor: colors.border,
    },
    iconCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.offWhite,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: colors.textPrimary,
        marginBottom: 4,
    },
    cardDesc: {
        fontSize: 12,
        color: colors.textSecondary,
    },
    arrow: {
        fontSize: 20,
        color: colors.textTertiary,
    },
    supportCard: {
        backgroundColor: colors.white,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
    },
    supportRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.divider,
        gap: 12,
    },
    supportText: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.textPrimary,
    }
});
