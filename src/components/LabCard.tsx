import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography, cardShadow } from '../theme/constants';

export type LabCardProps = {
  name: string;
  service: string;
  rating: string;
  hours: string;
  location: string;
  imageUri?: string | null;
  onPress?: () => void;
};

export function LabCard({
  name,
  service,
  rating,
  hours,
  location,
  imageUri = null,
  onPress,
}: LabCardProps) {
  const content = (
    <View style={styles.card}>
      <View style={styles.imageWrap}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.image} />
        ) : (
          <View style={styles.imagePlaceholder} />
        )}
      </View>
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>{name}</Text>
        <Text style={styles.service} numberOfLines={1}>{service}</Text>
        <View style={styles.ratingRow}>
          <Text style={styles.rating}>{rating}</Text>
          <Ionicons name="star" size={14} color={colors.yellow} />
        </View>
        <View style={styles.hoursRow}>
          <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
          <Text style={styles.hours}>{hours}</Text>
        </View>
        <View style={styles.locationRow}>
          <Ionicons name="location" size={14} color={colors.error} />
          <Text style={styles.location} numberOfLines={1}>{location}</Text>
        </View>
      </View>
    </View>
  );

  if (onPress) {
    return <Pressable onPress={onPress}>{content}</Pressable>;
  }
  return content;
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    marginBottom: spacing.md,
    ...cardShadow,
  },
  imageWrap: {
    width: 100,
    height: 100,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.surface,
  },
  content: {
    flex: 1,
    padding: spacing.md,
    minWidth: 0,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 2,
  },
  service: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  rating: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text,
  },
  hoursRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  hours: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  location: {
    flex: 1,
    fontSize: 12,
    color: colors.textSecondary,
  },
});
