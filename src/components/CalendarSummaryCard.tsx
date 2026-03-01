import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors, spacing, borderRadius, cardShadow } from '../theme/constants';

export type CalendarSummaryCardProps = {
  icon: React.ReactNode;
  label: string;
  count: string;
  backgroundColor?: string;
  onPress?: () => void;
};

export function CalendarSummaryCard({
  icon,
  label,
  count,
  backgroundColor = colors.background,
  onPress,
}: CalendarSummaryCardProps) {
  const content = (
    <>
      <View style={styles.iconRow}>{icon}</View>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.count}>{count}</Text>
    </>
  );

  const containerStyle = [styles.card, { backgroundColor }];

  if (onPress) {
    return (
      <Pressable
        style={({ pressed }) => [...containerStyle, pressed && styles.pressed]}
        onPress={onPress}
        hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
      >
        {content}
      </Pressable>
    );
  }

  return <View style={containerStyle}>{content}</View>;
}

const styles = StyleSheet.create({
  card: {
    minWidth: 88,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.md,
    marginRight: spacing.sm,
    ...cardShadow,
  },
  pressed: {
    opacity: 0.85,
  },
  iconRow: {
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    color: colors.text,
    marginBottom: 2,
  },
  count: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },
});
