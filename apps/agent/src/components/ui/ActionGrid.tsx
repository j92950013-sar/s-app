import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { colors, spacing, typography } from '../../theme';

interface ActionGridProps {
  title: string;
  children: React.ReactNode;
  showMore?: boolean;
  onMorePress?: () => void;
}

export const ActionGrid: React.FC<ActionGridProps> = ({
  title,
  children,
  showMore = false,
  onMorePress,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {showMore && (
          <TouchableOpacity
            onPress={onMorePress}
            style={styles.moreButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.moreText}>More</Text>
            <ChevronRight size={16} color={colors.actionBlue} />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.grid}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: typography.heading.h3.fontSize,
    lineHeight: typography.heading.h3.lineHeight,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  moreButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moreText: {
    fontSize: typography.body.small.fontSize,
    lineHeight: typography.body.small.lineHeight,
    color: colors.actionBlue,
    fontWeight: '600',
    marginRight: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.sm,
  },
});
