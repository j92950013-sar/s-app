import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { LucideIcon } from 'lucide-react-native';
import { colors, spacing, typography } from '../../theme';

interface ActionButtonProps {
  icon: LucideIcon;
  label: string;
  onPress: () => void;
  iconColor?: string;
  iconBackgroundColor?: string;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  icon: Icon,
  label,
  onPress,
  iconColor = colors.actionBlue,
  iconBackgroundColor = colors.paleBlue,
}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.iconContainer, { backgroundColor: iconBackgroundColor }]}>
        <Icon size={28} color={iconColor} strokeWidth={2} />
      </View>
      <Text style={styles.label} numberOfLines={2}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '100%',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  label: {
    fontSize: typography.body.small.fontSize,
    lineHeight: typography.body.small.lineHeight,
    color: colors.textPrimary,
    textAlign: 'center',
    fontWeight: '500',
  },
});
