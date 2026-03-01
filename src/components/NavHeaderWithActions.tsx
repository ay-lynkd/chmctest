import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../theme/constants';

export type NavHeaderWithActionsProps = {
  title: string;
  onBack?: () => void;
  showHeart?: boolean;
  showShare?: boolean;
  onHeartPress?: () => void;
  onSharePress?: () => void;
};

export function NavHeaderWithActions({
  title,
  onBack,
  showHeart = true,
  showShare = true,
  onHeartPress,
  onSharePress,
}: NavHeaderWithActionsProps) {
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.backBtn}
        onPress={onBack}
        hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
      >
        <Ionicons name="chevron-back" size={24} color={colors.text} />
      </Pressable>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.right}>
        {showHeart && (
          <Pressable style={styles.iconBtn} onPress={onHeartPress} hitSlop={8}>
            <Ionicons name="heart-outline" size={24} color={colors.text} />
          </Pressable>
        )}
        {showShare && (
          <Pressable style={styles.iconBtn} onPress={onSharePress} hitSlop={8}>
            <Ionicons name="share-social-outline" size={22} color={colors.text} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surfaceCard,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: {
    padding: spacing.xs,
    minWidth: 44,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minWidth: 44,
    justifyContent: 'flex-end',
  },
  iconBtn: {
    padding: spacing.xs,
  },
});
