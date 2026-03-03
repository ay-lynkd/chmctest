import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { colors, spacing, typography } from '../theme/constants';
import { QuickActionButton } from './QuickActionButton';

export type QuickActionItem = {
  id: string;
  label: string;
  icon: React.ReactNode;
  onPress?: () => void;
};

export type QuickActionsSectionProps = {
  title?: string;
  showAllLabel?: string;
  onShowAll?: () => void;
  actions?: QuickActionItem[];
};

const defaultActions: QuickActionItem[] = [
  {
    id: 'emergency',
    label: 'Emergency',
    icon: null,
  },
  {
    id: 'telemedicine',
    label: 'Telemedicine',
    icon: null,
  },
  {
    id: 'bed',
    label: 'Bed',
    icon: null,
  },
  {
    id: 'doctors',
    label: 'Doctors',
    icon: null,
  },
];

export function QuickActionsSection({
  title = 'Quick Actions',
  showAllLabel = 'Show all',
  onShowAll,
  actions = defaultActions,
}: QuickActionsSectionProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <TouchableOpacity onPress={onShowAll} activeOpacity={0.7}>
          <Text style={styles.showAll}>{showAllLabel}</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {actions.map((action) => (
          <QuickActionButton
            key={action.id}
            icon={action.icon}
            label={action.label}
            onPress={action.onPress}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    paddingHorizontal: 0,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  showAll: {
    fontSize: 14,
    color: colors.showAll,
    fontWeight: '500',
  },
  scrollContent: {
    paddingRight: spacing.md,
  },
});
