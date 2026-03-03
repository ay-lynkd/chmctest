import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, cardShadow } from '../theme/constants';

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

export function SummaryCard({ title, value, trend, icon, onPress }: SummaryCardProps) {
  const trendColor = trend?.direction === 'up' ? colors.success : colors.error;

  const content = (
    <View style={styles.inner}>
      <View style={styles.titleRow}>
        {icon}
        <Text style={styles.title}>{title}</Text>
      </View>
      <Text style={styles.value}>{value}</Text>
      {trend && (
        <View style={styles.trendRow}>
          <Ionicons
            name={trend.direction === 'up' ? 'trending-up' : 'trending-down'}
            size={18}
            color={trendColor}
          />
          <Text style={[styles.trendText, { color: trendColor }]}>
            {' '}{trend.label}
          </Text>
        </View>
      )}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
        {content}
      </TouchableOpacity>
    );
  }
  return <View style={styles.card}>{content}</View>;
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FBF7FF', // #F7EEFF at ~50% over white
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    marginHorizontal: 4,
    minWidth: 0,
    ...cardShadow,
  },
  inner: {},
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  value: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 6,
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendText: {
    fontSize: 12,
    fontWeight: '500',
  },
});
