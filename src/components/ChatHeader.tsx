import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../theme/constants';

export type ChatHeaderProps = {
  title: string;
  subtitle?: string;
  avatarUri?: string | null;
  onBack?: () => void;
  onCall?: () => void;
  onVideo?: () => void;
};

export function ChatHeader({
  title,
  subtitle = 'Online',
  avatarUri = null,
  onBack,
  onCall,
  onVideo,
}: ChatHeaderProps) {
  return (
    <View style={styles.container}>
      <Pressable style={styles.backBtn} onPress={onBack} hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}>
        <Ionicons name="chevron-back" size={24} color={colors.text} />
      </Pressable>
      <View style={styles.avatar}>
        {avatarUri ? (
          <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
        ) : (
          <View style={styles.avatarPlaceholder} />
        )}
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        <View style={styles.subtitleRow}>
          <View style={styles.onlineDot} />
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
      </View>
      <View style={styles.actions}>
        <Pressable style={[styles.actionBtn, styles.callBtn]} onPress={onCall} hitSlop={8}>
          <Ionicons name="call" size={20} color="#FFFFFF" />
        </Pressable>
        <Pressable style={[styles.actionBtn, styles.videoBtn]} onPress={onVideo} hitSlop={8}>
          <Ionicons name="videocam" size={20} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.surfaceCard,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: {
    padding: spacing.xs,
    marginRight: spacing.xs,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    marginRight: spacing.sm,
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
  info: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.success,
    marginRight: 4,
  },
  subtitle: {
    fontSize: 12,
    color: colors.success,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  callBtn: {
    backgroundColor: colors.chatCallGreen,
  },
  videoBtn: {
    backgroundColor: colors.chatVideoOrange,
  },
});
