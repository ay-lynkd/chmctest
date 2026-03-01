import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography, cardShadow } from '../theme/constants';

export type TodayAppointmentCardProps = {
  doctorName: string;
  specialty: string;
  dateTime: string;
  onPress?: () => void;
};

export function TodayAppointmentCard({
  doctorName,
  specialty,
  dateTime,
  onPress,
}: TodayAppointmentCardProps) {
  const content = (
    <LinearGradient
      colors={[colors.cardGradientStart, colors.cardGradientEnd]}
      style={styles.gradient}
    >
      <View style={styles.content}>
        <View style={styles.textBlock}>
          <Text style={styles.doctorName}>{doctorName}</Text>
          <Text style={styles.specialty}>{specialty}</Text>
          <View style={styles.dateRow}>
            <Ionicons name="calendar-outline" size={14} color={colors.textSecondary} />
            <Text style={styles.dateTime}>{dateTime}</Text>
          </View>
        </View>
        <View style={styles.avatarPlaceholder} />
      </View>
    </LinearGradient>
  );

  if (onPress) {
    return (
      <Pressable style={styles.wrapper} onPress={onPress} hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}>
        {content}
      </Pressable>
    );
  }
  return <View style={styles.wrapper}>{content}</View>;
}

const styles = StyleSheet.create({
  wrapper: {
    width: 280,
    marginRight: spacing.md,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...cardShadow,
  },
  gradient: {
    padding: spacing.md,
    borderRadius: borderRadius.lg,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textBlock: {},
  doctorName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 2,
  },
  specialty: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dateTime: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  avatarPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.surface,
  },
});
