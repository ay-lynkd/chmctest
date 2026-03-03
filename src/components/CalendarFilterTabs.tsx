import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../theme/constants';

export type CalendarFilterValue = 'upcoming' | 'past' | 'cancelled';

export type CalendarFilterTabsProps = {
  value: CalendarFilterValue;
  onChange: (value: CalendarFilterValue) => void;
  onFilterPress?: () => void;
};

const TABS: { key: CalendarFilterValue; label: string }[] = [
  { key: 'upcoming',  label: 'Upcoming'  },
  { key: 'past',      label: 'Past'      },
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
              style={styles.tabWrap}
              onPress={() => onChange(tab.key)}
              hitSlop={{ top: 8, bottom: 8, left: 4, right: 4 }}
            >
              {isSelected ? (
                <LinearGradient
                  colors={['#1A9460', '#0D6B40']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                  style={styles.tab}
                >
                  <Text style={styles.tabTextSelected}>{tab.label}</Text>
                </LinearGradient>
              ) : (
                <View style={styles.tabInactive}>
                  <Text style={styles.tabText}>{tab.label}</Text>
                </View>
              )}
            </Pressable>
          );
        })}
      </View>

      <Pressable
        style={styles.filterButton}
        onPress={onFilterPress}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Ionicons name="filter-outline" size={20} color={colors.textSecondary} />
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
    gap: 8,
  },
  tabWrap: {
    flex: 1,
  },
  tab: {
    paddingVertical: 11,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabInactive: {
    paddingVertical: 11,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    fontSize: 13,
    color: '#1A1A3E',
    fontWeight: '500',
  },
  tabTextSelected: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  filterButton: {
    width: 42,
    height: 42,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
