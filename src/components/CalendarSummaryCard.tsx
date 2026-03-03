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
  style,
}: CalendarSummaryCardProps & { style?: object }) {
  const content = (
    <>
      <View style={styles.iconRow}>{icon}</View>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.count}>{count}</Text>
    </>
  );

  const containerStyle = [styles.card, { backgroundColor }, style];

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
    flex: 1,
    paddingVertical: spacing.sm,   // less padding
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.lg,
    marginRight: spacing.sm,
    alignItems: 'flex-start',
    ...cardShadow,
  },
  iconRow: {
    marginBottom: 10,
  },
  label: {
    fontSize: 11,
    color: colors.textSecondary,
    marginBottom: 2,
    fontWeight: '500',
  },
  count: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
  },
});
