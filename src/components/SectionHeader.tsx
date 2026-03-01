import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors, spacing, typography } from '../theme/constants';

export type SectionHeaderProps = {
  title: string;
  showAllLabel?: string;
  onShowAll?: () => void;
};

export function SectionHeader({
  title,
  showAllLabel = 'Show all',
  onShowAll,
}: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {onShowAll && (
        <Pressable onPress={onShowAll} hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}>
          <Text style={styles.showAll}>{showAllLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
    paddingHorizontal: 0,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  showAll: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.primary,
  },
});
