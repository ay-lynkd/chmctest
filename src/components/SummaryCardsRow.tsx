import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SummaryCard, SummaryCardProps } from './SummaryCard';
import { spacing } from '../theme/constants';

export type SummaryCardsRowProps = {
  left: SummaryCardProps;
  right: SummaryCardProps;
};

export function SummaryCardsRow({ left, right }: SummaryCardsRowProps) {
  return (
    <View style={styles.container}>
      <SummaryCard {...left} />
      <SummaryCard {...right} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
    marginHorizontal: -4,
  },
});
