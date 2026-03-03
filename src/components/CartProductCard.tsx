import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, cardShadow } from '../theme/constants';

export type CartProductCardProps = {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  rating: string;
  reviewCount: string;
  quantity: number;
  onQuantityChange: (delta: number) => void;
  onRemove?: () => void;
  onSave?: () => void;
};

export function CartProductCard({
  id,
  name,
  price,
  originalPrice,
  rating,
  reviewCount,
  quantity,
  onQuantityChange,
  onRemove,
  onSave,
}: CartProductCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.imagePlaceholder}>
        <Ionicons name="medical-outline" size={24} color={colors.textSecondary} />
      </View>
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>{name}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{price}</Text>
          {originalPrice && (
            <Text style={styles.originalPrice}>{originalPrice}</Text>
          )}
        </View>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={12} color={colors.yellow} />
          <Text style={styles.ratingText}>{rating} ({reviewCount} reviews)</Text>
        </View>
        <View style={styles.qtyRow}>
          <Pressable
            style={styles.qtyBtn}
            onPress={() => onQuantityChange(-1)}
            hitSlop={8}
          >
            <Text style={styles.qtyBtnText}>−</Text>
          </Pressable>
          <Text style={styles.qtyValue}>{quantity}</Text>
          <Pressable
            style={styles.qtyBtn}
            onPress={() => onQuantityChange(1)}
            hitSlop={8}
          >
            <Text style={styles.qtyBtnText}>+</Text>
          </Pressable>
        </View>

      {(onSave || onRemove) && (
        <View style={styles.actionRow}>
          {onSave && (
            <Pressable
              style={styles.actionBtn}
              onPress={onSave}
              hitSlop={8}
            >
              <Text style={styles.actionText}>Save for later</Text>
            </Pressable>
          )}
          {onRemove && (
            <Pressable
              style={styles.actionBtn}
              onPress={onRemove}
              hitSlop={8}
            >
              <Text style={styles.actionText}>Remove</Text>
            </Pressable>
          )}
        </View>
      )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...cardShadow,
  },
  imagePlaceholder: {
    width: 72,
    height: 72,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surface,
    marginRight: spacing.md,
  },
  content: { flex: 1, minWidth: 0 },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  price: { fontSize: 14, fontWeight: '700', color: colors.text },
  originalPrice: {
    fontSize: 12,
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: spacing.sm,
  },
  ratingText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surface,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: { fontSize: 16, fontWeight: '600', color: colors.text },
  qtyValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    minWidth: 24,
    textAlign: 'center',
  },
  actionRow: {
    flexDirection: 'row',
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  actionBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surface,
  },
  actionText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
