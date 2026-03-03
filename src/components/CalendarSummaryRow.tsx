import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CalendarSummaryCard, CalendarSummaryCardProps } from './CalendarSummaryCard';
import { spacing } from '../theme/constants';

export type CalendarSummaryRowProps = {
  cards: CalendarSummaryCardProps[];
};

export function CalendarSummaryRow({ cards }: CalendarSummaryRowProps) {
  return (
    <View style={styles.container}>
      {cards.map((card, index) => (
        <CalendarSummaryCard
          key={index}
          {...card}
          style={index === cards.length - 1 ? { marginRight: 0 } : undefined}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
});
