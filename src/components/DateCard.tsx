import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../theme/constants';

export type DateCardProps = {
  dayNum: string;
  dayName: string;
  selected: boolean;
  onPress?: () => void;
};

export function DateCard({ dayNum, dayName, selected, onPress }: DateCardProps) {
  const content = (
    <View style={[styles.card, selected && styles.cardSelected]}>
      <Text style={[styles.dayNum, selected && styles.textSelected]}>{dayNum}</Text>
      <Text style={[styles.dayName, selected && styles.textSelected]}>{dayName}</Text>
    </View>
  );

  if (onPress) {
    return (
      <Pressable style={styles.wrapper} onPress={onPress} hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}>
        {content}
      </Pressable>
    );
  }
  return <View style={styles.wrapper}>{content}</View>;
}

const styles = StyleSheet.create({
  wrapper: { marginRight: spacing.sm },
  card: {
    width: 56,
    paddingVertical: 12,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardSelected: {
    backgroundColor: colors.primary,
  },
  dayNum: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  dayName: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  textSelected: {
    color: '#FFFFFF',
  },
});
