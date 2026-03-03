import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../theme/constants';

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
    <View style={styles.card}>
      <View style={styles.iconWrap}>
        <Ionicons
          name={iconName as 'document-text' | 'image'}
          size={28}
          color="#FFFFFF"
        />
      </View>
      <Text style={styles.filename} numberOfLines={1}>{filename}</Text>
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
    width: 90,
    marginRight: spacing.sm,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    alignItems: 'center',
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  filename: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
    textAlign: 'center',
  },
  date: {
    fontSize: 10,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});