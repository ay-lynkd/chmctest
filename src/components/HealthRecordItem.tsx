import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../theme/constants';

export type HealthRecordItemProps = {
  filename: string;
  date: string;
  type: 'pdf' | 'image';
  onPress?: () => void;
};

export function HealthRecordItem({
  filename,
  date,
  type,
  onPress,
}: HealthRecordItemProps) {
  const iconName = type === 'pdf' ? 'document-text' : 'image';
  const content = (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <Ionicons
          name={iconName as 'document-text' | 'image'}
          size={24}
          color={colors.primary}
        />
      </View>
      <Text style={styles.filename} numberOfLines={1}>
        {filename}
      </Text>
      <Text style={styles.date}>{date}</Text>
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        style={styles.wrapper}
        onPress={onPress}
        hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
      >
        {content}
      </Pressable>
    );
  }

  return <View style={styles.wrapper}>{content}</View>;
}

const styles = StyleSheet.create({
  wrapper: {
    minWidth: 100,
    marginRight: spacing.sm,
  },
  container: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    paddingVertical: spacing.md,
  },
  iconWrap: {
    marginBottom: 4,
  },
  filename: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.text,
    marginBottom: 2,
  },
  date: {
    fontSize: 11,
    color: colors.textSecondary,
  },
});
