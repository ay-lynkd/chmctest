import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography, cardShadow } from '../theme/constants';

export type AppointmentType = 'video' | 'voice' | 'chat';

export type CalendarAppointmentStatus = 'upcoming' | 'past' | 'cancelled';

export type CalendarAppointmentListItemProps = {
  patientName: string;
  condition: string;
  type: AppointmentType;
  dateTime: string;
  status: CalendarAppointmentStatus;
  avatarUri?: string | null;
  onCardPress?: () => void;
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

const ITEM_HEIGHT = 100;

export const CalendarAppointmentListItem = React.memo(function CalendarAppointmentListItem({
  patientName,
  condition,
  type,
  dateTime,
  status,
  avatarUri = null,
  onCardPress,
  onActionPress,
}: CalendarAppointmentListItemProps) {
  const config = typeConfig[type];

  const renderRight = useCallback(() => {
    if (status === 'past') {
      return (
        <View style={[styles.statusBadge, styles.statusPast]}>
          <Text style={styles.statusBadgeText}>Past</Text>
        </View>
      );
    }
    if (status === 'cancelled') {
      return (
        <View style={[styles.statusBadge, styles.statusCancelled]}>
          <Text style={styles.statusBadgeText}>Cancelled</Text>
        </View>
      );
    }
    return (
      <Pressable
        style={[styles.actionButton, { backgroundColor: config?.actionColor }]}
        onPress={onActionPress}
        hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
      >
        <Ionicons
          name={config?.actionIcon ?? 'chatbubble'}
          size={22}
          color="#FFFFFF"
        />
      </Pressable>
    );
  }, [status, config, onActionPress]);

  const content = (
    <>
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
      {renderRight()}
    </>
  );

  if (onCardPress) {
    return (
      <Pressable style={styles.container} onPress={onCardPress}>
        {content}
      </Pressable>
    );
  }

  return <View style={styles.container}>{content}</View>;
});

export const CALENDAR_LIST_ITEM_HEIGHT = ITEM_HEIGHT;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    minHeight: ITEM_HEIGHT,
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
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: borderRadius.full,
    marginLeft: spacing.sm,
  },
  statusPast: {
    backgroundColor: colors.statusPast,
  },
  statusCancelled: {
    backgroundColor: colors.statusCancelled,
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
