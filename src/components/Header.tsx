import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../theme/constants';

export type HeaderProps = {
  greeting?: string;
  subtitle?: string;
  avatarUri?: string | null;
  notificationCount?: number;
  onAvatarPress?: () => void;
  onNotificationPress?: () => void;
  showWalletButton?: boolean;
  onWalletPress?: () => void;
};

export function Header({
  greeting = 'Morning, Miya',
  subtitle = 'Feeling Happy Today',
  avatarUri = null,
  notificationCount = 10,
  onAvatarPress,
  onNotificationPress,
  showWalletButton = false,
  onWalletPress,
}: HeaderProps) {
  return (
    <View style={styles.container}>
      {/* ── Left: avatar + greeting ── */}
      <TouchableOpacity
        style={styles.left}
        onPress={onAvatarPress}
        activeOpacity={0.85}
        accessibilityRole="button"
        accessibilityLabel="Open profile"
      >
        <View style={styles.avatarWrapper}>
          {avatarUri ? (
            <Image
              source={{ uri: avatarUri }}
              style={styles.avatarImage}
              contentFit="cover"
              cachePolicy="memory-disk"
              priority="high"
            />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarLetter}>
                {greeting.split(',')[1]?.trim()?.[0] ?? 'M'}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.greetingBlock}>
          <Text style={styles.greetingText}>{greeting}</Text>
          <Text style={styles.subtitleText}>{subtitle}</Text>
        </View>
      </TouchableOpacity>

      {/* ── Right: wallet + bell buttons ── */}
      <View style={styles.right}>
        {showWalletButton && (
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onWalletPress}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Open wallet"
          >
            <Ionicons name="wallet-outline" size={22} color={colors.text} />
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.bellButton}
          onPress={onNotificationPress}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel={
            notificationCount > 0
              ? `${notificationCount} notifications`
              : 'Notifications'
          }
        >
          <Ionicons name="notifications-outline" size={22} color={colors.text} />

          {notificationCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {notificationCount > 99 ? '99+' : notificationCount}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  // ── Left ──────────────────────────────────────────────────────────────────
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  avatarWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E8EDF5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  greetingBlock: {
    gap: 2,
  },
  greetingText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A2E',
    letterSpacing: -0.3,
  },
  subtitleText: {
    fontSize: 13,
    color: '#8A8AA0',
    fontWeight: '400',
  },

  // ── Bell button ───────────────────────────────────────────────────────────
  iconButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  bellButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    // soft card shadow, matching design
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  badge: {
    position: 'absolute',
    top: 6,
    right: 6,
    minWidth: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: colors.primary,   // blue badge
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  badgeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: '800',
    lineHeight: 11,
  },
});
