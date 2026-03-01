import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography, cardShadow } from '../theme/constants';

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
  { icon: 'videocam' | 'call' | 'chatbubble'; label: string; actionIcon: 'videocam' | 'call' | 'chatbubble'; actionColor: string }
> = {
  video: {
    icon: 'videocam',
    label: 'Video Call',
    actionIcon: 'videocam',
    actionColor: colors.primary,
  },
  voice: {
    icon: 'call',
    label: 'Voice Call',
    actionIcon: 'call',
    actionColor: colors.success,
  },
  chat: {
    icon: 'chatbubble',
    label: 'Chat',
    actionIcon: 'chatbubble',
    actionColor: colors.orange,
  },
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
    <View style={styles.container}>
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
        <Text style={styles.name} numberOfLines={1}>
          {patientName}
        </Text>
        <Text style={styles.condition} numberOfLines={1}>
          {condition}
        </Text>
        <View style={styles.meta}>
          <Ionicons
            name={config?.icon ?? 'calendar'}
            size={14}
            color={colors.textSecondary}
          />
          <Text style={styles.metaText}>
            {config?.label ?? type} | {dateTime}
          </Text>
        </View>
      </View>
      <TouchableOpacity
        style={[styles.actionButton, { backgroundColor: config?.actionColor }]}
        onPress={onActionPress}
        activeOpacity={0.7}
      >
        <Ionicons
          name={config?.actionIcon ?? 'chatbubble'}
          size={22}
          color="#FFFFFF"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...cardShadow,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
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
    fontSize: 16,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    ...typography.subtitle,
    color: colors.text,
    marginBottom: 2,
  },
  condition: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    ...typography.small,
    color: colors.textSecondary,
  },
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
  },
});