import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { colors, spacing, typography } from '../theme/constants';
import { AppointmentCard, AppointmentCardProps } from './AppointmentCard';

export type UpcomingAppointmentsSectionProps = {
  title?: string;
  showAllLabel?: string;
  onShowAll?: () => void;
  appointments: AppointmentCardProps[];
};

export function UpcomingAppointmentsSection({
  title = 'Upcoming Appointments',
  showAllLabel = 'Show all',
  onShowAll,
  appointments,
}: UpcomingAppointmentsSectionProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <TouchableOpacity onPress={onShowAll} activeOpacity={0.7}>
          <Text style={styles.showAll}>{showAllLabel}</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        style={styles.list}
        data={appointments}
        keyExtractor={(apt) => `${apt.patientName}-${apt.dateTime}`}
        renderItem={({ item }) => <AppointmentCard {...item} />}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    paddingHorizontal: spacing.xs,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  showAll: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
  },
  list: {
    flexGrow: 0,
  },
});
