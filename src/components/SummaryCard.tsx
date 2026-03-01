import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography, cardShadow } from '../theme/constants';

export type SummaryCardProps = {
  title: string;
  value: string;
  trend?: {
    label: string;
    direction: 'up' | 'down';
  };
  icon: React.ReactNode;
  onPress?: () => void;
};

export function SummaryCard({
  title,
  value,
  trend,
  icon,
  onPress,
}: SummaryCardProps) {
  const trendColor = trend?.direction === 'up' ? colors.success : colors.error;
  const TrendIcon =
    trend?.direction === 'up'
      ? () => <Ionicons name="trending-up" size={12} color={trendColor} />
      : () => <Ionicons name="trending-down" size={12} color={trendColor} />;

  const content = (
    <View style={styles.inner}>
      <View style={styles.titleRow}>
        {icon}
        <Text style={styles.title}>{title}</Text>
      </View>
      <Text style={styles.value}>{value}</Text>
      {trend && (
        <View style={styles.trendRow}>
          <TrendIcon />
          <Text style={[styles.trendText, { color: trendColor }]}>
            {trend.label}
          </Text>
        </View>
      )}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={onPress}
        activeOpacity={0.8}
      >
        {content}
      </TouchableOpacity>
    );
  }

  return <View style={styles.card}>{content}</View>;
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginHorizontal: 4,
    minWidth: 0,
    ...cardShadow,
  },
  inner: {},
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  title: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: 8,
  },
  value: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  trendText: {
    fontSize: 11,
  },
});
