import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { colors, spacing, borderRadius, cardShadow } from '../../theme/constants';

export type VendorOrderCardVariant = 'orders' | 'pendingOrders' | 'orderStatus';

export type VendorOrderCardProps = {
  customerName: string;
  avatarUri?: string;
  orderedItem: string;
  orderId: string;
  quantity: string;
  paymentLabel: string;
  paymentColor?: string;
  paymentBg?: string;
  variant: VendorOrderCardVariant;
  onPress?: () => void;
  onPrimaryAction?: () => void;
  primaryLabel?: string;
  onSecondaryAction?: () => void;
  secondaryLabel?: string;
};

export function VendorOrderCard({
  customerName,
  avatarUri,
  orderedItem,
  orderId,
  quantity,
  paymentLabel,
  paymentColor = '#E18A00',
  paymentBg = '#FFF6E5',
  variant,
  onPress,
  onPrimaryAction,
  primaryLabel,
  onSecondaryAction,
  secondaryLabel,
}: VendorOrderCardProps) {
  const isPressable = !!onPress;

  return (
    <Pressable
      onPress={onPress}
      disabled={!isPressable}
      style={({ pressed }) => [
        styles.card,
        isPressable && pressed && styles.cardPressed,
      ]}
    >
      <View style={styles.headerRow}>
        <View style={styles.avatarWrap}>
          {avatarUri ? (
            <Image source={{ uri: avatarUri }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder} />
          )}
        </View>
        <View style={styles.headerText}>
          <Text style={styles.customerName} numberOfLines={1}>
            {customerName}
          </Text>
          <Text style={styles.subText} numberOfLines={1}>
            Ordered : {orderedItem}    Order ID : {orderId}
          </Text>
          <Text style={styles.subText}>Quantity : {quantity}</Text>
        </View>
      </View>

      <View style={[styles.paymentBadge, { backgroundColor: paymentBg }]}>
        <Text style={[styles.paymentText, { color: paymentColor }]}>
          {paymentLabel}
        </Text>
      </View>

      {/* Footer actions */}
      {variant === 'orders' && (
        <View style={styles.footerRow}>
          {primaryLabel && (
            <Pressable
              onPress={onPrimaryAction}
              style={({ pressed }) => [
                styles.primaryBtn,
                pressed && styles.btnPressed,
              ]}
            >
              <Text style={styles.primaryLabel}>{primaryLabel}</Text>
            </Pressable>
          )}
          {secondaryLabel && (
            <Pressable
              onPress={onSecondaryAction}
              style={({ pressed }) => [
                styles.secondaryBtn,
                pressed && styles.btnPressed,
              ]}
            >
              <Text style={styles.secondaryLabel}>{secondaryLabel}</Text>
            </Pressable>
          )}
        </View>
      )}

      {variant === 'pendingOrders' && primaryLabel && (
        <Pressable
          onPress={onPrimaryAction}
          style={({ pressed }) => [
            styles.fullWidthBtn,
            styles.scheduleBtn,
            pressed && styles.btnPressed,
          ]}
        >
          <Text style={styles.scheduleLabel}>{primaryLabel}</Text>
        </Pressable>
      )}

      {variant === 'orderStatus' && primaryLabel && (
        <View style={styles.statusFooter}>
          <Pressable
            onPress={onPrimaryAction}
            style={({ pressed }) => [
              styles.statusBtn,
              pressed && styles.btnPressed,
            ]}
          >
            <Text style={styles.statusLabel}>{primaryLabel}</Text>
          </Pressable>
        </View>
      )}
    </Pressable>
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
  cardPressed: {
    opacity: 0.95,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  avatarWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    marginRight: spacing.md,
    backgroundColor: '#F0F2F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: 24,
    backgroundColor: '#DDE2EE',
  },
  headerText: {
    flex: 1,
    minWidth: 0,
  },
  customerName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 2,
  },
  subText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  paymentBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: 999,
    marginTop: spacing.sm,
  },
  paymentText: {
    fontSize: 12,
    fontWeight: '600',
  },
  footerRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  primaryBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: colors.signupBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  secondaryBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: '#FFE4E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#D6453D',
  },
  fullWidthBtn: {
    marginTop: spacing.md,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scheduleBtn: {
    backgroundColor: '#DDF5E6',
  },
  scheduleLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A9460',
  },
  statusFooter: {
    marginTop: spacing.md,
    alignItems: 'flex-end',
  },
  statusBtn: {
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  statusLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
  btnPressed: {
    opacity: 0.9,
  },
});

