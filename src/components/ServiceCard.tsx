import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { colors, spacing, borderRadius, cardShadow } from '../theme/constants';

export type ServiceCardProps = {
  title: string;
  description: string;
  price: string;
  originalPrice?: string;
  discountPercent?: number;
  imageUri?: string | null;
  added: boolean;
  onAdd?: () => void;
  onRemove?: () => void;
};

export const ServiceCard = React.memo(function ServiceCard({
  title,
  description,
  price,
  originalPrice,
  discountPercent,
  imageUri = null,
  added,
  onAdd,
  onRemove,
}: ServiceCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.imageWrap}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.image} />
        ) : (
          <View style={styles.imagePlaceholder} />
        )}
        {discountPercent != null && discountPercent > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{discountPercent}%</Text>
          </View>
        )}
      </View>
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      <Text style={styles.description} numberOfLines={2}>{description}</Text>
      <View style={styles.priceRow}>
        <Text style={styles.price}>{price}</Text>
        {originalPrice && (
          <Text style={styles.originalPrice}>{originalPrice}</Text>
        )}
      </View>
      <Pressable
        style={[styles.actionBtn, added ? styles.actionBtnRemove : styles.actionBtnAdd]}
        onPress={added ? onRemove : onAdd}
        hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
      >
        <Text style={styles.actionBtnText}>{added ? 'Remove' : 'Add'}</Text>
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 0,
    maxWidth: '50%',
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    padding: spacing.sm,
    marginBottom: spacing.md,
    marginHorizontal: 2,
    ...cardShadow,
  },
  imageWrap: {
    width: '100%',
    aspectRatio: 1.2,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    marginBottom: spacing.sm,
    position: 'relative',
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
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: colors.discountOrange,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  discountText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: spacing.sm,
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  originalPrice: {
    fontSize: 12,
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  actionBtn: {
    alignSelf: 'flex-end',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: borderRadius.sm,
  },
  actionBtnAdd: {
    backgroundColor: colors.primary,
  },
  actionBtnRemove: {
    backgroundColor: colors.chartFill,
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
