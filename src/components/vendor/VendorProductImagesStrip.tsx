import React from 'react';
import { View, Text, StyleSheet, Pressable, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, spacing, cardShadow } from '../../theme/constants';

export type VendorProductImagesStripProps = {
  onAddImage?: () => void;
  onAddFromCamera?: () => void;
  imageUris?: string[];
};

export function VendorProductImagesStrip({
  onAddImage,
  onAddFromCamera,
  imageUris = [],
}: VendorProductImagesStripProps) {
  return (
    <View style={styles.card}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.strip}
      >
        {/* Gallery upload box */}
        <Pressable style={styles.uploadBox} onPress={onAddImage} hitSlop={8}>
          <View style={styles.uploadIconWrap}>
            <Ionicons name="images-outline" size={22} color={colors.primary} />
          </View>
          <Text style={styles.uploadLabel}>Gallery</Text>
        </Pressable>

        {/* Camera upload box */}
        <Pressable style={styles.uploadBox} onPress={onAddFromCamera} hitSlop={8}>
          <View style={styles.uploadIconWrap}>
            <Ionicons name="camera-outline" size={22} color={colors.primary} />
          </View>
          <Text style={styles.uploadLabel}>Camera</Text>
        </Pressable>

        {/* Existing images */}
        {imageUris.map((uri, index) => (
          <View key={`${uri}-${index}`} style={styles.imageThumb}>
            <Image source={{ uri }} style={styles.image} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.xl,
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: '#ECEFF4',
    padding: spacing.md,
    marginBottom: spacing.lg,
    ...cardShadow,
  },
  strip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  uploadBox: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.lg,
    borderWidth: 1.5,
    borderColor: '#C8D0E0',
    borderStyle: 'dashed',
    backgroundColor: '#F8FAFF',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  uploadIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  imageThumb: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});