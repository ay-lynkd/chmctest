import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, cardShadow } from '../../theme/constants';

export type VendorShopCardProps = {
  name: string;
  address: string;
  hours: string;
  logoUri: string;
  galleryUris?: string[];
};

export function VendorShopCard({
  name,
  address,
  hours,
  logoUri,
  galleryUris = [],
}: VendorShopCardProps) {
  return (
    <View style={styles.card}>
      {/* Top row: logo + details */}
      <View style={styles.topRow}>
        <View style={styles.logoWrap}>
          <Image
            source={{ uri: logoUri }}
            style={styles.logo}
            contentFit="cover"
          />
        </View>
        <View style={styles.details}>
          <Text style={styles.name} numberOfLines={1}>{name}</Text>
          <View style={styles.row}>
            <Ionicons name="location-outline" size={14} color="#9CA3AF" />
            <Text style={styles.meta} numberOfLines={1}>{address}</Text>
          </View>
          <View style={styles.row}>
            <Ionicons name="time-outline" size={14} color="#9CA3AF" />
            <Text style={styles.meta}>{hours}</Text>
          </View>
        </View>
      </View>

      {/* Gallery row: full width below */}
      {galleryUris.length > 0 && (
        <View style={styles.galleryRow}>
          {galleryUris.slice(0, 3).map((uri, index) => (
            <View key={uri + index} style={styles.galleryItem}>
              <Image
                source={{ uri }}
                style={styles.galleryImage}
                contentFit="cover"
              />
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...cardShadow,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  logoWrap: {
    width: 72,
    height: 72,
    borderRadius: 16,
    overflow: 'hidden',
    marginRight: spacing.md,
    backgroundColor: colors.surface,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  details: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  meta: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: 4,
    flexShrink: 1,
  },
  galleryRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: spacing.xs,
  },
  galleryItem: {
    flex: 1,
    height: 72,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  galleryImage: {
    width: '100%',
    height: '100%',
  },
});