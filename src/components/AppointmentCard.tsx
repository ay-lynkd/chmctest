import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, cardShadow } from '../theme/constants';

export type AppointmentType = 'video' | 'voice' | 'chat';

export type AppointmentCardProps = {
  patientName: string;
  condition: string;
  type: AppointmentType;
  dateTime: string;
  avatarUri?: string | null;
  onActionPress?: () => void;
};

const typeConfig: Record<
  AppointmentType,
  { icon: 'videocam' | 'call' | 'chatbubble-ellipses'; label: string; actionColor: string }
> = {
  video: { icon: 'videocam',            label: 'Video Call',  actionColor: colors.primary },
  voice: { icon: 'call',                label: 'Voice Call',  actionColor: colors.success },
  chat:  { icon: 'chatbubble-ellipses', label: 'Chat',        actionColor: colors.orange  },
};

export function AppointmentCard({
  patientName,
  condition,
  type,
  dateTime,
  avatarUri = null,
  onActionPress,
}: AppointmentCardProps) {
  const config = typeConfig[type];

  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        {avatarUri ? (
          <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarLetter}>
              {patientName.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>{patientName}</Text>
        <Text style={styles.condition} numberOfLines={1}>{condition}</Text>
        <View style={styles.meta}>
          <Ionicons name={config.icon} size={13} color={colors.textSecondary} />
          <Text style={styles.metaText}> {config.label} | {dateTime}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.actionBtn, { backgroundColor: config.actionColor }]}
        onPress={onActionPress}
        activeOpacity={0.8}
      >
        <Ionicons name={config.icon} size={20} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...cardShadow,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    overflow: 'hidden',
    marginRight: spacing.md,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 2,
  },
  condition: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  actionBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
  },
});