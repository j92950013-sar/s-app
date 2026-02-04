import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert, Modal } from 'react-native';
import { colors, typography, spacing } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronRight, Phone, Lock, HelpCircle, LogOut, Copy, User, CreditCard, X, ShieldCheck } from 'lucide-react-native';

export const ProfileScreen = () => {
    const [biometricEnabled, setBiometricEnabled] = useState(false);
    const [referralModalVisible, setReferralModalVisible] = useState(false);

    // Mock Referral Data
    const REFERRALS = [
        { name: 'Suresh Gupta', status: 'Active', reward: '₹25,000' },
        { name: 'Neha Kapoor', status: 'Pending', reward: '-' },
    ];

    const toggleSwitch = () => setBiometricEnabled(previousState => !previousState);

    const ReferralModal = () => (
        <Modal
            animationType="slide"
            transparent={true}
            visible={referralModalVisible}
            onRequestClose={() => setReferralModalVisible(false)}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Refer & Earn</Text>
                        <TouchableOpacity onPress={() => setReferralModalVisible(false)}>
                            <X size={24} color={colors.textSecondary} />
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.modalBodyText}>
                        Invite friends to invest in CITADEL Alpha Fund and earn <Text style={{ fontWeight: 'bold' }}>₹25,000 credit</Text> toward your management fee!
                    </Text>

                    <View style={styles.referralLinkContainer}>
                        <Text style={styles.referralLink}>citadelfund.in/r/AMT7K9</Text>
                        <TouchableOpacity style={styles.copyButton} onPress={() => Alert.alert('Copied', 'Referral link copied to clipboard.')}>
                            <Text style={styles.copyButtonText}>Copy</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.referralList}>
                        <Text style={styles.sectionHeader}>Your Referrals</Text>
                        {REFERRALS.map((ref, index) => (
                            <View key={index} style={styles.referralItem}>
                                <Text style={styles.referralName}>{ref.name}</Text>
                                <View style={styles.referralStatusBox}>
                                    <Text style={[styles.referralStatus, { color: ref.status === 'Active' ? colors.success : colors.warning }]}>
                                        {ref.status}
                                    </Text>
                                    {ref.status === 'Active' && <Text style={styles.referralReward}>Credit: {ref.reward}</Text>}
                                </View>
                            </View>
                        ))}
                    </View>
                </View>
            </View>
        </Modal>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ReferralModal />
            <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Profile</Text>
                </View>

                {/* Personal Info */}
                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>Personal Details</Text>
                    <View style={styles.card}>
                        <View style={styles.row}>
                            <Text style={styles.label}>Name</Text>
                            <Text style={styles.value}>Mr. Amit Sharma</Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.label}>Investor Code</Text>
                            <Text style={styles.value}>CIT-INV-00023</Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.label}>Email</Text>
                            <Text style={styles.value}>amit.sharma@example.com</Text>
                        </View>
                        <View style={[styles.row, { borderBottomWidth: 0 }]}>
                            <Text style={styles.label}>Phone</Text>
                            <Text style={styles.value}>+91 98765 43210</Text>
                        </View>
                    </View>
                </View>

                {/* Address & Nominee */}
                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>Key Information</Text>
                    <View style={styles.card}>
                        <View style={styles.row}>
                            <Text style={styles.label}>Address</Text>
                            <Text style={styles.value}>12B, Palm Grove Heights, Worli, Mumbai - 400018</Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.label}>Nominee</Text>
                            <Text style={styles.value}>Mrs. Priya Sharma (Wife)</Text>
                        </View>
                        <View style={[styles.row, { borderBottomWidth: 0 }]}>
                            <Text style={styles.label}>Linked Bank</Text>
                            <Text style={styles.value}>HDFC Bank (**** 1234)</Text>
                        </View>
                    </View>
                </View>

                {/* Referral Section */}
                <View style={styles.section}>
                    <TouchableOpacity style={styles.referralBanner} onPress={() => setReferralModalVisible(true)}>
                        <View>
                            <Text style={styles.referralBannerTitle}>Refer & Earn ₹25,000</Text>
                            <Text style={styles.referralBannerSubtitle}>Invite friends to Citadel Alpha Fund</Text>
                        </View>
                        <ChevronRight size={24} color={colors.white} />
                    </TouchableOpacity>
                </View>

                {/* Settings */}
                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>Settings & Support</Text>
                    <View style={styles.card}>
                        <TouchableOpacity style={styles.row} onPress={() => Alert.alert('Contacting Agent', 'Calling Rahul Malhotra...')}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Phone size={18} color={colors.actionBlue} style={{ marginRight: 12 }} />
                                <View>
                                    <Text style={styles.labelPrimary}>Contact Relationship Manager</Text>
                                    <Text style={styles.subLabel}>Rahul Malhotra (+91 98765 00000)</Text>
                                </View>
                            </View>
                            <ChevronRight size={20} color={colors.textTertiary} />
                        </TouchableOpacity>

                        <View style={styles.row}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Lock size={18} color={colors.actionBlue} style={{ marginRight: 12 }} />
                                <Text style={styles.labelPrimary}>Biometric Lock</Text>
                            </View>
                            <Switch
                                trackColor={{ false: colors.border, true: colors.actionBlue }}
                                thumbColor={colors.white}
                                onValueChange={toggleSwitch}
                                value={biometricEnabled}
                            />
                        </View>

                        <TouchableOpacity style={styles.row} onPress={() => Alert.alert('Change Password', 'Feature coming soon.')}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <ShieldCheck size={18} color={colors.actionBlue} style={{ marginRight: 12 }} />
                                <Text style={styles.labelPrimary}>Change Password</Text>
                            </View>
                            <ChevronRight size={20} color={colors.textTertiary} />
                        </TouchableOpacity>

                        <TouchableOpacity style={[styles.row, { borderBottomWidth: 0 }]} onPress={() => Alert.alert('Support', 'Contacting support...')}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <HelpCircle size={18} color={colors.actionBlue} style={{ marginRight: 12 }} />
                                <Text style={styles.labelPrimary}>Help & Support</Text>
                            </View>
                            <ChevronRight size={20} color={colors.textTertiary} />
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Citadel Investment App v1.1.0</Text>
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
        marginBottom: 16,
    },
    headerTitle: {
        ...typography.heading.h2,
        color: colors.actionBlue,
    },
    section: {
        paddingHorizontal: spacing.screenPadding,
        marginBottom: 24,
    },
    sectionHeader: {
        ...typography.heading.h4,
        color: colors.textSecondary,
        marginBottom: 8,
        textTransform: 'uppercase',
        fontSize: 12,
        fontWeight: '700',
    },
    card: {
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12,
        overflow: 'hidden',
    },
    row: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.divider,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    label: {
        ...typography.body.regular,
        color: colors.textSecondary,
        flex: 1,
    },
    labelPrimary: {
        ...typography.body.regular,
        color: colors.textPrimary,
        fontWeight: '500',
    },
    subLabel: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 2,
    },
    value: {
        ...typography.body.regular,
        color: colors.textPrimary,
        fontWeight: '500',
        flex: 2,
        textAlign: 'right',
    },
    referralBanner: {
        backgroundColor: colors.brandBlue,
        padding: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: 12,
        shadowColor: colors.brandBlue,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    referralBannerTitle: {
        ...typography.heading.h4,
        color: colors.white,
    },
    referralBannerSubtitle: {
        ...typography.body.small,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 4,
    },
    footer: {
        padding: 24,
        alignItems: 'center',
    },
    footerText: {
        ...typography.body.caption,
        color: colors.textTertiary,
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: colors.white,
        padding: 24,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        minHeight: 450,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    modalTitle: {
        ...typography.heading.h2,
        color: colors.actionBlue,
    },
    modalBodyText: {
        ...typography.body.large,
        color: colors.textPrimary,
        marginBottom: 24,
        lineHeight: 24,
    },
    referralLinkContainer: {
        flexDirection: 'row',
        borderWidth: 1,
        borderColor: colors.borderDark,
        borderRadius: 8,
        marginBottom: 24,
        overflow: 'hidden',
    },
    referralLink: {
        flex: 1,
        padding: 16,
        ...typography.mono.regular,
        color: colors.textPrimary,
        backgroundColor: colors.offWhite,
    },
    copyButton: {
        padding: 16,
        backgroundColor: colors.actionBlue,
        justifyContent: 'center',
    },
    copyButtonText: {
        color: colors.white,
        fontWeight: '600',
    },
    referralList: {
        marginTop: 8,
    },
    referralItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: colors.divider,
    },
    referralName: {
        ...typography.body.regular,
        fontWeight: '500',
        color: colors.textPrimary,
    },
    referralStatusBox: {
        alignItems: 'flex-end',
    },
    referralStatus: {
        ...typography.body.small,
        fontWeight: '600',
    },
    referralReward: {
        ...typography.body.caption,
        color: colors.success,
    }
});
