import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, cardShadow } from '../theme/constants';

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
          <Image source={{ uri: imageUri }} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Ionicons name="flask-outline" size={32} color="#C0CDE0" />
          </View>
        )}
      </View>
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>{name}</Text>
        <Text style={styles.service} numberOfLines={1}>{service}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.rating}>{rating}</Text>
          <Ionicons name="star" size={14} color="#F5A623" />
          <Ionicons name="time-outline" size={14} color={colors.textSecondary} style={styles.clockIcon} />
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
    return (
      <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={name}>
        {content}
      </Pressable>
    );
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
    width: 120,
    height: 130,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E8EDF5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    padding: spacing.md,
    justifyContent: 'center',
    minWidth: 0,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 3,
  },
  service: {
    fontSize: 13,
    color: '#8A8AA0',
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 6,
  },
  rating: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A1A2E',
  },
  clockIcon: {
    marginLeft: 8,
  },
  hours: {
    fontSize: 13,
    color: '#8A8AA0',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  location: {
    flex: 1,
    fontSize: 13,
    color: '#8A8AA0',
  },
});
