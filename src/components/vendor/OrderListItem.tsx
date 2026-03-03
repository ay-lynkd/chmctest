import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export type OrderStatus = 'Delivered' | 'Pending' | 'Cancelled';

export type OrderItemData = {
  id: string;
  name: string;
  orderId: string;
  quantity: string;
  status: OrderStatus;
  price: string;
  avatarUri?: string;
};

const BADGE_STYLE: Record<OrderStatus, { bg: string; text: string }> = {
  Delivered: { bg: '#ECEFFE', text: '#5B6EAE' },
  Pending:   { bg: '#FFF4E0', text: '#F5A623' },
  Cancelled: { bg: '#FFF0EF', text: '#E53935' },
};

export function OrderListItem({ item, isLast = false }: { item: OrderItemData; isLast?: boolean }) {
  const badge = BADGE_STYLE[item.status] ?? BADGE_STYLE.Pending;

  return (
    <View style={[styles.row, !isLast && styles.divider]}>
      <View style={styles.avatar}>
        {item.avatarUri ? (
          <Image source={{ uri: item.avatarUri }} style={styles.avatarImg} resizeMode="cover" />
        ) : (
          <Ionicons name="medical-outline" size={22} color="#B0B5C0" />
        )}
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.orderId}>Order ID {item.orderId}</Text>
        <Text style={styles.qty}>{item.quantity}</Text>
      </View>

      <View style={styles.right}>
        <View style={[styles.badge, { backgroundColor: badge.bg }]}>
          <Text style={[styles.badgeText, { color: badge.text }]}>{item.status}</Text>
        </View>
        <Text style={styles.price}>{item.price}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },
  divider: { borderBottomWidth: 1, borderBottomColor: '#F0F2F5' },
  avatar: { width: 50, height: 50, borderRadius: 25, overflow: 'hidden', marginRight: 12, backgroundColor: '#F0F2F5', alignItems: 'center', justifyContent: 'center' },
  avatarImg: { width: '100%', height: '100%' },
  info: { flex: 1, minWidth: 0 },
  name: { fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 2 },
  orderId: { fontSize: 12, color: '#9CA3AF', marginBottom: 1 },
  qty: { fontSize: 12, color: '#9CA3AF' },
  right: { alignItems: 'flex-end', gap: 8 },
  badge: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 8 },
  badgeText: { fontSize: 12, fontWeight: '600' },
  price: { fontSize: 16, fontWeight: '700', color: '#111827' },
});
