import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, cardShadow } from '../theme/constants';

export type AppointmentCartCardProps = {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  mode: string;
  onReschedule?: () => void;
  onCancel?: () => void;
};

export function AppointmentCartCard({
  doctorName,
  specialty,
  date,
  time,
  mode,
  onReschedule,
  onCancel,
}: AppointmentCartCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.avatar} />
        <View style={styles.doctorInfo}>
          <Text style={styles.doctorName}>{doctorName}</Text>
          <Text style={styles.specialty}>{specialty}</Text>
        </View>
      </View>
      <View style={styles.details}>
        <View style={styles.detailItem}>
          <Ionicons name="calendar-outline" size={14} color={colors.textSecondary} />
          <Text style={styles.detailText}>{date}</Text>
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
          <Text style={styles.detailText}>{time}</Text>
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="videocam-outline" size={14} color={colors.textSecondary} />
          <Text style={styles.detailText}>{mode}</Text>
        </View>
      </View>
      <View style={styles.actions}>
        <Pressable
          style={styles.rescheduleBtn}
          onPress={onReschedule}
          hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
        >
          <Text style={styles.rescheduleBtnText}>Reschedule</Text>
        </Pressable>
        <Pressable
          style={styles.cancelBtn}
          onPress={onCancel}
          hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
        >
          <Text style={styles.cancelBtnText}>Cancel</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...cardShadow,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    marginRight: spacing.md,
  },
  doctorInfo: { flex: 1, minWidth: 0 },
  doctorName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  specialty: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  details: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  rescheduleBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.chartFill,
  },
  rescheduleBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  cancelBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  cancelBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
});
