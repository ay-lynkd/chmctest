import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { CalendarSummaryCard, CalendarSummaryCardProps } from './CalendarSummaryCard';
import { spacing } from '../theme/constants';

export type CalendarSummaryRowProps = {
  cards: CalendarSummaryCardProps[];
};

export function CalendarSummaryRow({ cards }: CalendarSummaryRowProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
      style={styles.scroll}
    >
      {cards.map((card, index) => (
        <CalendarSummaryCard key={index} {...card} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    marginBottom: spacing.md,
  },
  content: {
    paddingRight: spacing.md,
  },
});
