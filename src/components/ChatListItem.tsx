import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, cardShadow } from '../theme/constants';

export type ChatListItemProps = {
  id: string;
  name: string;
  lastMessage: string;
  lastMessageType?: 'text' | 'document';
  timestamp: string;
  unreadCount?: number;
  avatarUri?: string | null;
  onPress?: () => void;
};

export const CHAT_LIST_ITEM_HEIGHT = 80;

export const ChatListItem = React.memo(function ChatListItem({
  name,
  lastMessage,
  lastMessageType = 'text',
  timestamp,
  unreadCount = 0,
  avatarUri = null,
  onPress,
}: ChatListItemProps) {
  const content = (
    <View style={styles.row}>
      <View style={styles.avatar}>
        {avatarUri ? (
          <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
        ) : (
          <View style={styles.avatarPlaceholder} />
        )}
      </View>
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.name} numberOfLines={1}>{name}</Text>
          <Text style={styles.timestamp}>{timestamp}</Text>
        </View>
        <View style={styles.messageRow}>
          {lastMessageType === 'text' && (
            <Ionicons name="checkmark-done" size={14} color={colors.primary} style={styles.checkIcon} />
          )}
          {lastMessageType === 'document' && (
            <Ionicons name="document-text" size={14} color={colors.primary} style={styles.checkIcon} />
          )}
          <Text style={styles.lastMessage} numberOfLines={1}>{lastMessage}</Text>
          {unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{unreadCount > 99 ? '99+' : unreadCount}</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );

  if (onPress) {
    return (
      <Pressable style={styles.wrapper} onPress={onPress} hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}>
        {content}
      </Pressable>
    );
  }
  return <View style={styles.wrapper}>{content}</View>;
});

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    padding: spacing.md,
    ...cardShadow,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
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
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    flex: 1,
    marginRight: spacing.sm,
  },
  timestamp: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 0,
  },
  checkIcon: {
    marginRight: 4,
  },
  lastMessage: {
    flex: 1,
    fontSize: 14,
    color: colors.textSecondary,
    minWidth: 0,
  },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    marginLeft: spacing.sm,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
