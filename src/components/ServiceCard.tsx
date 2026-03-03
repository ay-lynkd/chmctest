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
          <Image source={{ uri: imageUri }} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={styles.imagePlaceholder} />
        )}
        {discountPercent != null && discountPercent > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{discountPercent}%</Text>
          </View>
        )}
      </View>
      <Text style={styles.title} numberOfLines={2}>{title}</Text>
      <Text style={styles.description} numberOfLines={2}>{description}</Text>
      <View style={styles.bottomRow}>
        <View style={styles.priceCol}>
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
          <Text style={[styles.actionBtnText, added && styles.actionBtnTextRemove]}>
            {added ? 'Remove' : 'Add'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 0,
    maxWidth: '50%',
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    padding: 10,
    marginBottom: spacing.md,
    marginHorizontal: 4,
    ...cardShadow,
  },
  imageWrap: {
    width: '100%',
    aspectRatio: 1.3,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    marginBottom: spacing.sm,
    position: 'relative',
    backgroundColor: '#F0F4F8',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E8EDF5',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#F5A623',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  discountText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 3,
  },
  description: {
    fontSize: 12,
    color: '#8A8AA0',
    lineHeight: 17,
    marginBottom: 10,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  originalPrice: {
    fontSize: 12,
    color: '#B0B0C0',
    textDecorationLine: 'line-through',
  },
  actionBtn: {
    paddingVertical: 7,
    paddingHorizontal: 18,
    borderRadius: borderRadius.full,
  },
  actionBtnAdd: {
    backgroundColor: '#4D89FD',
  },
  actionBtnRemove: {
    backgroundColor: '#F0F4FF',
    borderWidth: 1,
    borderColor: '#4D89FD',
  },
  actionBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  actionBtnTextRemove: {
    color: '#4D89FD',
  },
});
