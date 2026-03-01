import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography, cardShadow } from '../theme/constants';

export type ProductCardProps = {
  name: string;
  quantity: string;
  price: string;
  originalPrice?: string;
  discountPercent?: number;
  inCart?: boolean;
  quantityInCart?: number;
  onPress?: () => void;
  onAddToCart?: () => void;
  onQuantityChange?: (delta: number) => void;
};

export function ProductCard({
  name,
  quantity,
  price,
  originalPrice,
  discountPercent,
  inCart = false,
  quantityInCart = 1,
  onPress,
  onAddToCart,
  onQuantityChange,
}: ProductCardProps) {
  const imageAndName = (
    <>
      <View style={styles.imagePlaceholder} />
      <Text style={styles.name} numberOfLines={2}>{name}</Text>
    </>
  );

  return (
    <View style={styles.card}>
      {discountPercent != null && discountPercent > 0 && (
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{discountPercent}%</Text>
        </View>
      )}
      {onPress ? (
        <Pressable onPress={onPress} hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}>
          {imageAndName}
        </Pressable>
      ) : (
        imageAndName
      )}
      <Text style={styles.quantity} numberOfLines={1}>{quantity}</Text>
      <View style={styles.priceRow}>
        <Text style={styles.price}>{price}</Text>
        {originalPrice && (
          <Text style={styles.originalPrice}>{originalPrice}</Text>
        )}
      </View>
      {inCart ? (
        <View style={styles.quantityRow}>
          <Pressable
            style={styles.qtyBtn}
            onPress={() => onQuantityChange?.(-1)}
            hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
          >
            <Text style={styles.qtyBtnText}>−</Text>
          </Pressable>
          <Text style={styles.qtyValue}>{quantityInCart}</Text>
          <Pressable
            style={styles.qtyBtn}
            onPress={() => onQuantityChange?.(1)}
            hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
          >
            <Text style={styles.qtyBtnText}>+</Text>
          </Pressable>
        </View>
      ) : (
        <Pressable
          style={styles.addBtn}
          onPress={onAddToCart}
          hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
        >
          <Ionicons name="cart-outline" size={20} color={colors.primary} />
        </Pressable>
      )}
    </View>
  );
}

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
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: colors.discountOrange,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    zIndex: 1,
  },
  discountText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  imagePlaceholder: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  quantity: {
    fontSize: 11,
    color: colors.textSecondary,
    marginBottom: 4,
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
  addBtn: {
    alignSelf: 'flex-start',
    padding: 4,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  qtyValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    minWidth: 24,
    textAlign: 'center',
  },
});
