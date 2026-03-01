import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../theme/constants';

export type TimeFilterOption = 'today' | 'weekly' | 'monthly' | 'yearly';

const SEGMENTS: { key: TimeFilterOption; label: string }[] = [
  { key: 'today', label: 'Today' },
  { key: 'weekly', label: 'Weekly' },
  { key: 'monthly', label: 'Monthly' },
  { key: 'yearly', label: 'Yearly' },
];

export type TimeFilterSegmentsProps = {
  value: TimeFilterOption;
  onChange: (value: TimeFilterOption) => void;
  options?: { key: TimeFilterOption; label: string }[];
};

export function TimeFilterSegments({
  value,
  onChange,
  options = SEGMENTS,
}: TimeFilterSegmentsProps) {
  return (
    <View style={styles.container}>
      {options.map((opt) => {
        const isSelected = value === opt.key;
        return (
          <TouchableOpacity
            key={opt.key}
            style={[styles.segment, isSelected && styles.segmentSelected]}
            onPress={() => onChange(opt.key)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.segmentText,
                isSelected && styles.segmentTextSelected,
              ]}
            >
              {opt.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: 4,
    marginBottom: spacing.lg,
  },
  segment: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.sm,
  },
  segmentSelected: {
    backgroundColor: colors.accent,
  },
  segmentText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  segmentTextSelected: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
