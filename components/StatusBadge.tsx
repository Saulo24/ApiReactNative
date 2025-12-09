import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';

interface StatusBadgeProps {
  isActive: boolean;
  activeText: string;
  inactiveText: string;
}

export function StatusBadge({ isActive, activeText, inactiveText }: StatusBadgeProps) {
  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: isActive ? `${COLORS.success}20` : `${COLORS.error}20` },
      ]}
    >
      <Ionicons
        name={isActive ? 'checkmark-circle' : 'close-circle'}
        size={18}
        color={isActive ? COLORS.success : COLORS.error}
      />
      <Text
        style={[
          styles.badgeText,
          { color: isActive ? COLORS.success : COLORS.error },
        ]}
      >
        {isActive ? activeText : inactiveText}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    marginRight: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  badgeText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    marginLeft: SPACING.xs,
  },
});

