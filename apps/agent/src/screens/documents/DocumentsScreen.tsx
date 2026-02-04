import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
} from 'react-native';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { colors, typography, spacing } from '../../theme';

// Types
interface HelpCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
}

interface ContactOption {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  action: () => void;
}

interface Document {
  id: string;
  name: string;
  date: string;
  type: string;
}

// Mock data
const HELP_CATEGORIES: HelpCategory[] = [
  {
    id: '1',
    title: 'Account & Services',
    icon: '👤',
    description: 'Account details, statements, profile updates',
  },
  {
    id: '2',
    title: 'Transactions',
    icon: '💳',
    description: 'Payments, transfers, transaction history',
  },
  {
    id: '3',
    title: 'Cards',
    icon: '💳',
    description: 'Debit & credit cards, limits, PIN services',
  },
  {
    id: '4',
    title: 'Investments',
    icon: '📈',
    description: 'Mutual funds, stocks, portfolio management',
  },
  {
    id: '5',
    title: 'Loans',
    icon: '🏠',
    description: 'Home loans, personal loans, eligibility',
  },
  {
    id: '6',
    title: 'Insurance',
    icon: '🛡️',
    description: 'Life, health, vehicle insurance policies',
  },
];

const FAQS: FAQ[] = [
  {
    id: '1',
    question: 'How do I reset my mobile banking password?',
    answer: 'You can reset your password by clicking on "Forgot Password" on the login screen. You will receive an OTP on your registered mobile number and email to create a new password.',
  },
  {
    id: '2',
    question: 'What are the transaction limits for online transfers?',
    answer: 'For NEFT/RTGS transfers, the limit is ₹10 lakhs per day. For IMPS, the limit is ₹2 lakhs per transaction. You can request limit increases through NetBanking or by visiting your branch.',
  },
  {
    id: '3',
    question: 'How do I update my contact information?',
    answer: 'You can update your mobile number and email through NetBanking by going to Profile > Update Contact Details. For address changes, please visit your nearest branch with address proof.',
  },
  {
    id: '4',
    question: 'What should I do if my card is lost or stolen?',
    answer: 'Immediately call our 24x7 customer care at 1800-267-6161 to block your card. You can also block it through NetBanking or Mobile Banking under the Cards section.',
  },
  {
    id: '5',
    question: 'How long does it take to process a loan application?',
    answer: 'Pre-approved loans are disbursed within 24 hours. For new loan applications, processing typically takes 3-5 business days after document verification.',
  },
];

const DOCUMENTS: Document[] = [
  {
    id: '1',
    name: 'Account Statement - January 2026',
    date: 'Feb 01, 2026',
    type: 'PDF',
  },
  {
    id: '2',
    name: 'Tax Statement FY 2025-26',
    date: 'Jan 31, 2026',
    type: 'PDF',
  },
  {
    id: '3',
    name: 'Interest Certificate 2025',
    date: 'Jan 15, 2026',
    type: 'PDF',
  },
];

export const DocumentsScreen: React.FC = () => {
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  const handleCall = () => {
    Linking.openURL('tel:18002676161');
  };

  const handleEmail = () => {
    Linking.openURL('mailto:support@hdfcbank.com');
  };

  const handleChat = () => {
    console.log('Opening chat...');
  };

  const handleCategoryPress = (category: HelpCategory) => {
    console.log('Category pressed:', category.title);
  };

  const handleDocumentPress = (doc: Document) => {
    console.log('Document pressed:', doc.name);
  };

  const contactOptions: ContactOption[] = [
    {
      id: '1',
      title: 'Call Us',
      subtitle: '1800-267-6161 (24x7)',
      icon: '📞',
      action: handleCall,
    },
    {
      id: '2',
      title: 'Email',
      subtitle: 'support@hdfcbank.com',
      icon: '✉️',
      action: handleEmail,
    },
    {
      id: '3',
      title: 'Chat with Us',
      subtitle: 'Available 24x7',
      icon: '💬',
      action: handleChat,
    },
  ];

  return (
    <ScreenWrapper scroll={false}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Support</Text>
          <Text style={styles.subtitle}>
            We're here to help you 24x7
          </Text>
        </View>

        {/* Help Categories Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How can we help you?</Text>
          <View style={styles.categoriesGrid}>
            {HELP_CATEGORIES.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={styles.categoryCard}
                onPress={() => handleCategoryPress(category)}
                activeOpacity={0.7}
              >
                <View style={styles.categoryIconContainer}>
                  <Text style={styles.categoryIcon}>{category.icon}</Text>
                </View>
                <Text style={styles.categoryTitle}>{category.title}</Text>
                <Text style={styles.categoryDescription}>
                  {category.description}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* FAQ Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          <View style={styles.faqContainer}>
            {FAQS.map((faq) => {
              const isExpanded = expandedFAQ === faq.id;
              return (
                <View key={faq.id} style={styles.faqItem}>
                  <TouchableOpacity
                    style={styles.faqQuestionContainer}
                    onPress={() => toggleFAQ(faq.id)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.faqQuestion}>{faq.question}</Text>
                    <Text style={styles.faqToggle}>
                      {isExpanded ? '−' : '+'}
                    </Text>
                  </TouchableOpacity>
                  {isExpanded && (
                    <View style={styles.faqAnswerContainer}>
                      <Text style={styles.faqAnswer}>{faq.answer}</Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        </View>

        {/* Contact Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Us</Text>
          <View style={styles.contactContainer}>
            {contactOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={styles.contactCard}
                onPress={option.action}
                activeOpacity={0.7}
              >
                <View style={styles.contactIconContainer}>
                  <Text style={styles.contactIcon}>{option.icon}</Text>
                </View>
                <View style={styles.contactContent}>
                  <Text style={styles.contactTitle}>{option.title}</Text>
                  <Text style={styles.contactSubtitle}>{option.subtitle}</Text>
                </View>
                <Text style={styles.contactArrow}>→</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Documents Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Documents & Statements</Text>
          <View style={styles.documentsContainer}>
            {DOCUMENTS.map((doc) => (
              <TouchableOpacity
                key={doc.id}
                style={styles.documentCard}
                onPress={() => handleDocumentPress(doc)}
                activeOpacity={0.7}
              >
                <View style={styles.documentIconContainer}>
                  <Text style={styles.documentIconText}>{doc.type}</Text>
                </View>
                <View style={styles.documentContent}>
                  <Text style={styles.documentName}>{doc.name}</Text>
                  <Text style={styles.documentDate}>{doc.date}</Text>
                </View>
                <View style={styles.downloadButton}>
                  <Text style={styles.downloadIcon}>↓</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  header: {
    marginBottom: spacing.xl,
    paddingBottom: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontFamily: typography.heading.fontFamily,
    fontSize: typography.heading.h1.fontSize,
    lineHeight: typography.heading.h1.lineHeight,
    fontWeight: typography.heading.h1.fontWeight,
    color: colors.actionBlue,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: typography.body.regular.fontSize,
    color: colors.textSecondary,
    lineHeight: typography.body.regular.lineHeight,
  },
  section: {
    marginBottom: spacing.xxl,
  },
  sectionTitle: {
    fontSize: typography.body.large.fontSize,
    fontWeight: '700',
    color: colors.navy,
    marginBottom: spacing.lg,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  // Help Categories
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  categoryCard: {
    width: '48%',
    backgroundColor: colors.white,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 140,
  },
  categoryIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: colors.paleBlue,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  categoryIcon: {
    fontSize: 24,
  },
  categoryTitle: {
    fontSize: typography.body.regular.fontSize,
    fontWeight: '700',
    color: colors.navy,
    marginBottom: spacing.xs,
  },
  categoryDescription: {
    fontSize: typography.body.small.fontSize,
    color: colors.textSecondary,
    lineHeight: typography.body.small.lineHeight * 1.4,
  },
  // FAQ Section
  faqContainer: {
    gap: spacing.sm,
  },
  faqItem: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  faqQuestionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
  },
  faqQuestion: {
    flex: 1,
    fontSize: typography.body.regular.fontSize,
    fontWeight: '600',
    color: colors.navy,
    marginRight: spacing.md,
  },
  faqToggle: {
    fontSize: 24,
    fontWeight: '300',
    color: colors.brandBlue,
    width: 24,
    textAlign: 'center',
  },
  faqAnswerContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  faqAnswer: {
    fontSize: typography.body.regular.fontSize,
    color: colors.textSecondary,
    lineHeight: typography.body.regular.lineHeight * 1.5,
  },
  // Contact Options
  contactContainer: {
    gap: spacing.md,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  contactIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: colors.paleBlue,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  contactIcon: {
    fontSize: 24,
  },
  contactContent: {
    flex: 1,
  },
  contactTitle: {
    fontSize: typography.body.regular.fontSize,
    fontWeight: '700',
    color: colors.navy,
    marginBottom: spacing.xs,
  },
  contactSubtitle: {
    fontSize: typography.body.small.fontSize,
    color: colors.textSecondary,
  },
  contactArrow: {
    fontSize: 20,
    color: colors.brandBlue,
    fontWeight: '600',
  },
  // Documents Section
  documentsContainer: {
    gap: spacing.md,
  },
  documentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  documentIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: colors.paleBlue,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  documentIconText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.actionBlue,
    letterSpacing: 0.5,
  },
  documentContent: {
    flex: 1,
  },
  documentName: {
    fontSize: typography.body.regular.fontSize,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  documentDate: {
    fontSize: typography.body.small.fontSize,
    color: colors.textSecondary,
  },
  downloadButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.paleBlue,
  },
  downloadIcon: {
    fontSize: 20,
    color: colors.brandBlue,
    fontWeight: '700',
  },
  bottomSpacer: {
    height: spacing.xl,
  },
});
