import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, cardShadow } from '../theme/constants';

export type DocumentCardProps = {
  title: string;
  date: string;
  onPress?: () => void;
};

export function DocumentCard({ title, date, onPress }: DocumentCardProps) {
  const content = (
    <View style={styles.card}>
      <Ionicons name="document-text" size={36} color={colors.primary} />
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      <Text style={styles.date}>{date}</Text>
    </View>
  );

  if (onPress) {
    return (
      <Pressable style={styles.wrapper} onPress={onPress} hitSlop={8}>
        {content}
      </Pressable>
    );
  }
  return <View style={styles.wrapper}>{content}</View>;
}

const styles = StyleSheet.create({
  wrapper: {
    width: 120,
    marginRight: spacing.sm,
  },
  card: {
    width: 120,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.chatFileCard,
    borderWidth: 1,
    borderColor: colors.border,
    ...cardShadow,
  },
  title: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text,
    marginTop: spacing.sm,
    marginBottom: 4,
  },
  date: {
    fontSize: 11,
    color: colors.textSecondary,
  },
});
