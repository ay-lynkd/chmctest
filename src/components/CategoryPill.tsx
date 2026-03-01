import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../theme/constants';

export type CategoryPillProps = {
  label: string;
  icon: React.ReactNode;
  selected?: boolean;
  onPress?: () => void;
};

export function CategoryPill({ label, icon, selected, onPress }: CategoryPillProps) {
  const content = (
    <View style={[styles.pill, selected && styles.pillSelected]}>
      <View style={styles.iconWrap}>{icon}</View>
      <Text style={[styles.label, selected && styles.labelSelected]} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        style={styles.wrapper}
        onPress={onPress}
        hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
      >
        {content}
      </Pressable>
    );
  }
  return <View style={styles.wrapper}>{content}</View>;
}

const styles = StyleSheet.create({
  wrapper: {
    marginRight: spacing.sm,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pillSelected: {
    backgroundColor: colors.categorySelected,
    borderColor: colors.categorySelected,
  },
  iconWrap: {
    marginRight: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.text,
  },
  labelSelected: {
    color: '#FFFFFF',
  },
});
