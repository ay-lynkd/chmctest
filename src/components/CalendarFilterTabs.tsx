import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../theme/constants';

export type CalendarFilterValue = 'upcoming' | 'past' | 'cancelled';

export type CalendarFilterTabsProps = {
  value: CalendarFilterValue;
  onChange: (value: CalendarFilterValue) => void;
  onFilterPress?: () => void;
};

const TABS: { key: CalendarFilterValue; label: string }[] = [
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'past', label: 'Past' },
  { key: 'cancelled', label: 'Cancelled' },
];

export function CalendarFilterTabs({
  value,
  onChange,
  onFilterPress,
}: CalendarFilterTabsProps) {
  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        {TABS.map((tab) => {
          const isSelected = value === tab.key;
          return (
            <Pressable
              key={tab.key}
              style={[
                styles.tab,
                isSelected && styles.tabSelected,
              ]}
              onPress={() => onChange(tab.key)}
              hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
            >
              <Text
                style={[
                  styles.tabText,
                  isSelected && styles.tabTextSelected,
                ]}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Pressable
        style={styles.filterButton}
        onPress={onFilterPress}
        hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
      >
        <Ionicons
          name="filter-outline"
          size={20}
          color={colors.textSecondary}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  tabs: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.sm,
  },
  tabSelected: {
    backgroundColor: colors.filterActive,
  },
  tabText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  tabTextSelected: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
